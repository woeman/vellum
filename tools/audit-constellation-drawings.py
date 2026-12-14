#!/usr/bin/env python3
"""Audit the installed Heavens drawings against SKY figure stars.

    python tools/audit-constellation-drawings.py
    python tools/audit-constellation-drawings.py --strict
    python tools/audit-constellation-drawings.py --output /tmp/vellum-audit
    python tools/audit-constellation-drawings.py --self-test

Requires Python 3.10+, Node.js, Pillow, NumPy and SciPy. This is read-only with
respect to artwork, astronomy data and app code. The output directory is the
only place written. See its exception-report.md for the measurement contract.
Exit 0: audit produced, possibly with review findings; exit 1: structural error,
or a primary off-mask/near star under --strict; exit 2: setup/argument failure.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import math
import platform
import re
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path

import numpy as np
import PIL
from PIL import Image, ImageDraw, ImageFont
import scipy
from scipy import ndimage
from scipy.spatial import cKDTree

SCHEMA_VERSION = 1
THRESHOLDS = (1, 16, 64, 128)
PRIMARY_ALPHA = 16
NEAR_UNITS = 1.0
SEVERE_UNITS = 2.0
INSTRUMENTS = (
    "antlia", "caelum", "circinus", "fornax", "horologium", "microscopium",
    "norma", "octans", "pictor", "pyxis", "reticulum", "sculptor", "sextans", "telescopium",
)
TRANSFORMS = {
    "identity": lambda p: p,
    "mirror_east_west": lambda p: np.column_stack((100 - p[:, 0], p[:, 1])),
    "mirror_north_south": lambda p: np.column_stack((p[:, 0], 100 - p[:, 1])),
    "rotate_180": lambda p: 100 - p,
    "rotate_90_clockwise": lambda p: np.column_stack((p[:, 1], 100 - p[:, 0])),
    "rotate_270_clockwise": lambda p: np.column_stack((100 - p[:, 1], p[:, 0])),
    "transpose_diagonal": lambda p: p[:, ::-1],
    "transpose_antidiagonal": lambda p: 100 - p[:, ::-1],
}
# Names describe transformations of the ARTWORK. Tests sample the unchanged
# alpha through their inverse coordinate maps (e.g. clockwise art -> CCW points).
COLORS = {"on": "#217747", "near": "#b97608", "miss": "#c93132", "error": "#c93132"}
BG, INK, MUTED = "#f4efdf", "#233349", "#576273"


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def command(args: list[str], cwd: Path) -> str:
    return subprocess.check_output(args, cwd=cwd, text=True, stderr=subprocess.PIPE).strip()


def load_data(root: Path) -> dict:
    # Evaluate only data sources in a VM without filesystem/network bindings.
    code = r"""
const fs = require('node:fs'), vm = require('node:vm');
const source = ['js/data-sky.js', 'js/data-heavens.js'].map(p => fs.readFileSync(p,'utf8')).join('\n');
const result = vm.runInNewContext(source + '\n;({sky:SKY,constellations:CONSTELLATIONS,signs:STAR_SIGNS})', Object.create(null), {timeout:2000});
process.stdout.write(JSON.stringify(result));
"""
    return json.loads(command(["node", "-e", code], root))


def mapping(width: int, height: int) -> dict:
    """SVG xMidYMid meet: chart (0..100) to original, uncropped raster."""
    scale = min(100.0 / width, 100.0 / height)
    return {"scale_chart_units_per_pixel": scale,
            "offset_x": (100 - width * scale) / 2,
            "offset_y": (100 - height * scale) / 2}


def chart_to_pixels(points: np.ndarray, width: int, height: int) -> np.ndarray:
    m = mapping(width, height)
    return (points - [m["offset_x"], m["offset_y"]]) / m["scale_chart_units_per_pixel"]


def pixels_to_chart(points: np.ndarray, width: int, height: int) -> np.ndarray:
    m = mapping(width, height)
    return points * m["scale_chart_units_per_pixel"] + [m["offset_x"], m["offset_y"]]


def nearest_samples(alpha: np.ndarray, points: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Use the supplied chart convention x*width/100, rounding half up.

    An index outside the raster is transparent. This convention is explicit,
    repeatable and differs from browser filtering by less than one native pixel.
    """
    height, width = alpha.shape
    native = chart_to_pixels(points, width, height)
    indices = np.floor(native + 0.5).astype(int)
    valid = ((indices[:, 0] >= 0) & (indices[:, 0] < width) &
             (indices[:, 1] >= 0) & (indices[:, 1] < height))
    values = np.zeros(len(points), dtype=np.uint8)
    values[valid] = alpha[indices[valid, 1], indices[valid, 0]]
    return values, native, indices


class MaskMeasure:
    """Exact distance to the nearest thresholded native raster pixel centre."""
    def __init__(self, alpha: np.ndarray, threshold: int):
        self.alpha = alpha
        self.threshold = threshold
        self.height, self.width = alpha.shape
        self.scale = mapping(self.width, self.height)["scale_chart_units_per_pixel"]
        mask = alpha >= threshold
        self.count = int(mask.sum())
        # For a point outside a mask, a nearest foreground pixel is on its edge.
        boundary = mask & ~ndimage.binary_erosion(mask, border_value=0)
        y, x = np.nonzero(boundary)
        self.tree = cKDTree(np.column_stack((x, y))) if len(x) else None

    def measure(self, points: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
        values, native, _ = nearest_samples(self.alpha, points)
        if self.tree is None:
            return values, np.full(len(points), np.inf), np.full((len(points), 2), np.nan)
        distances, ids = self.tree.query(native)
        nearest = self.tree.data[ids].copy()
        on = values >= self.threshold
        distances[on] = 0
        nearest[on] = native[on]
        return values, distances * self.scale, pixels_to_chart(nearest, self.width, self.height)


def graph_components(stars: list, lines: list) -> list[list[int]]:
    adjacency = [set() for _ in stars]
    for a, b in lines:
        adjacency[a].add(b)
        adjacency[b].add(a)
    remaining = set(range(len(stars)))
    components = []
    while remaining:
        pending, group = [min(remaining)], []
        while pending:
            index = pending.pop()
            if index not in remaining:
                continue
            remaining.remove(index)
            group.append(index)
            pending.extend(sorted(adjacency[index], reverse=True))
        components.append(sorted(group))
    return components


def finite(value: float, digits: int = 5) -> float | None:
    return round(float(value), digits) if np.isfinite(value) else None


def status(alpha: int, distance: float) -> str:
    if alpha >= PRIMARY_ALPHA:
        return "on"
    return "near" if distance <= NEAR_UNITS else "miss"


def orientation_check(points: np.ndarray, measure: MaskMeasure) -> dict:
    scores = {}
    for name, transform in TRANSFORMS.items():
        alpha, distance, _ = measure.measure(transform(points))
        scores[name] = {
            "on": int((alpha >= measure.threshold).sum()),
            "near": int(((alpha < measure.threshold) & (distance <= NEAR_UNITS)).sum()),
            "miss": int((distance > NEAR_UNITS).sum()),
            "mean_distance_units": finite(np.mean(distance)),
            "max_distance_units": finite(np.max(distance)),
        }
    def key(name):
        score = scores[name]
        return (-score["on"], score["mean_distance_units"] if score["mean_distance_units"] is not None else math.inf)
    best_key = min(key(name) for name in scores)
    best = [name for name in scores if key(name) == best_key]
    identity = scores["identity"]
    winning = scores[best[0]]
    gain = winning["on"] - identity["on"]
    distance_gain = (identity["mean_distance_units"] or 0) - (winning["mean_distance_units"] or 0)
    # Diagnostic, never an instruction to flip. Sparse outlines can favour a
    # wrong transformation coincidentally; anatomy still needs visual review.
    meaningful = ("identity" not in best and
                  (gain >= max(2, math.ceil(len(points) * 0.15)) or
                   (gain >= 1 and distance_gain >= 1)))
    return {"alpha_threshold": measure.threshold, "scores": scores,
            "best_transforms": best, "identity_is_best": "identity" in best,
            "identity_tied_for_best": "identity" in best and len(best) > 1,
            "review_flag": meaningful, "on_star_gain": gain,
            "interpretation": "diagnostic_only; no transform is applied"}


def serpens_components(alpha: np.ndarray, points: np.ndarray, groups: list[list[int]]) -> dict:
    findings = {}
    _, _, indices = nearest_samples(alpha, points)
    for threshold in (16, 64, 128):
        labels, count = ndimage.label(alpha >= threshold, structure=np.ones((3, 3), dtype=int))
        sizes = np.bincount(labels.ravel())
        selected = []
        for group in groups:
            ids = [int(labels[y, x]) if 0 <= x < alpha.shape[1] and 0 <= y < alpha.shape[0] else 0
                   for x, y in indices[group]]
            selected.append({"stars": group, "alpha_component_at_star": ids,
                             "component_ids": sorted(set(ids) - {0}), "off_mask_stars": [i for i, c in zip(group, ids) if c == 0]})
        shared = sorted(set(selected[0]["component_ids"]) & set(selected[1]["component_ids"])) if len(selected) == 2 else []
        findings[str(threshold)] = {
            "eight_connected_components": int(count),
            "components_at_least_0_1_percent_canvas": int((sizes[1:] >= alpha.size * 0.001).sum()),
            "star_groups": selected, "shared_components": shared,
            "separate_at_star_locations": len(groups) == 2 and not shared and all(len(g["component_ids"]) == 1 and not g["off_mask_stars"] for g in selected),
        }
    return findings


def audit_one(root: Path, constellation: dict, sky: dict) -> dict:
    cid = constellation["id"]
    rel = f"art/vellum/{'zodiac' if constellation.get('sign') else 'constellations'}/{cid}.webp"
    result = {"id": cid, "name": constellation["name"], "path": rel,
              "kind": "zodiac" if constellation.get("sign") else "constellation",
              "instrument_review": cid in INSTRUMENTS, "errors": []}
    file = root / rel
    if not file.is_file():
        result["errors"].append("Installed WebP is missing")
        return result
    result.update({"sha256": sha256(file), "bytes": file.stat().st_size})
    try:
        with Image.open(file) as source:
            source.load()
            width, height = source.size
            result.update({"width": width, "height": height, "format": source.format, "mode": source.mode,
                           "has_alpha_channel": "A" in source.getbands() or "transparency" in source.info})
            alpha = np.asarray(source.convert("RGBA").getchannel("A"))
    except Exception as exc:
        result["errors"].append(f"Cannot decode artwork: {exc}")
        return result
    if not result["has_alpha_channel"]:
        result["errors"].append("No alpha channel")
    if np.all(alpha == 255):
        result["errors"].append("Fully opaque canvas; alpha does not isolate a figure")
    if not np.any(alpha >= PRIMARY_ALPHA):
        result["errors"].append("No visible figure at the primary alpha threshold")
    result["mapping"] = mapping(width, height)
    result["alpha"] = {"min": int(alpha.min()), "max": int(alpha.max()),
                       "transparent_fraction": round(float((alpha == 0).mean()), 6),
                       "opaque_fraction": round(float((alpha == 255).mean()), 6),
                       "fraction_at_threshold": {str(t): round(float((alpha >= t).mean()), 6) for t in THRESHOLDS}}
    visible_y, visible_x = np.where(alpha >= PRIMARY_ALPHA)
    result["alpha_bounds_pixels"] = [int(visible_x.min()), int(visible_y.min()), int(visible_x.max()), int(visible_y.max())] if len(visible_x) else None
    try:
        stars, lines = sky["s"], sky["l"]
        if not stars:
            raise ValueError("no figure stars")
        points = np.asarray([s[:2] for s in stars], dtype=float)
        if not np.isfinite(points).all() or np.any(points < 0) or np.any(points > 100):
            raise ValueError("figure star coordinate outside 0..100 or non-finite")
        if any(len(pair) != 2 or any(not isinstance(i, int) or i < 0 or i >= len(stars) for i in pair) for pair in lines):
            raise ValueError("invalid figure-line index")
        groups = graph_components(stars, lines)
    except Exception as exc:
        result["errors"].append(f"Invalid SKY figure data: {exc}")
        return result
    result["star_count"], result["line_count"], result["graph_components"] = len(stars), len(lines), groups
    values, native, indices = nearest_samples(alpha, points)
    measures = {threshold: MaskMeasure(alpha, threshold) for threshold in THRESHOLDS}
    distances = {threshold: measures[threshold].measure(points) for threshold in THRESHOLDS}
    labels = {int(item[0]): item[1] for item in sky.get("n", [])}
    component_by_index = {i: n for n, group in enumerate(groups) for i in group}
    records = []
    for index, star in enumerate(stars):
        distance = distances[PRIMARY_ALPHA][1][index]
        records.append({
            "index": index, "label": labels.get(index, ""), "x": star[0], "y": star[1],
            "magnitude": star[2], "graph_component": component_by_index[index],
            "native_x": finite(native[index, 0]), "native_y": finite(native[index, 1]),
            "sample_x": int(indices[index, 0]), "sample_y": int(indices[index, 1]),
            "alpha": int(values[index]), "status": status(int(values[index]), float(distance)),
            "severe": bool(distance > SEVERE_UNITS),
            "distances_chart_units": {str(t): finite(distances[t][1][index]) for t in THRESHOLDS},
            "distances_native_pixels": {str(t): finite(distances[t][1][index] / result["mapping"]["scale_chart_units_per_pixel"]) for t in THRESHOLDS},
            "nearest_primary_mask_chart": [finite(v) for v in distances[PRIMARY_ALPHA][2][index]],
        })
    result["stars"] = records
    result["counts"] = {key: sum(s["status"] == key for s in records) for key in ("on", "near", "miss")}
    result["min_star_alpha"] = min(s["alpha"] for s in records)
    result["max_distance_units"] = finite(np.max(distances[PRIMARY_ALPHA][1]))
    result["threshold_checks"] = {
        str(t): {"on": int((values >= t).sum()),
                 "near": int(((values < t) & (distances[t][1] <= NEAR_UNITS)).sum()),
                 "miss": int((distances[t][1] > NEAR_UNITS).sum())} for t in THRESHOLDS}
    result["orientation"] = orientation_check(points, measures[64])
    if cid == "serpens":
        result["serpens_alpha_components"] = serpens_components(alpha, points, groups)
        reasons = []
        if len(groups) != 2:
            reasons.append(f"Expected two Serpens figure-star groups, found {len(groups)}")
        for threshold in (16, 64):
            detail = result["serpens_alpha_components"][str(threshold)]
            if not detail["separate_at_star_locations"]:
                reasons.append(f"Serpens groups are not independently on separate alpha components at threshold {threshold}")
            if detail["components_at_least_0_1_percent_canvas"] != 2:
                reasons.append(f"Expected two substantial Serpens alpha components at threshold {threshold}; found {detail['components_at_least_0_1_percent_canvas']}")
        result["serpens_separation_review"] = {"review_flag": bool(reasons), "reasons": reasons,
                                                "note": "Threshold 128 remains sensitivity-only; 16/64 separation concerns require visual review."}
    return result


def font(size: int, bold: bool = False):
    family = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    try:
        return ImageFont.truetype(family, size)
    except OSError:
        return ImageFont.load_default(size=size)


def overlap_area(a, b):
    return max(0, min(a[2], b[2]) - max(a[0], b[0])) * max(0, min(a[3], b[3]) - max(a[1], b[1]))


def label_position(draw, text, text_font, point, radius, size, reserved, markers):
    """Deterministic greedy placement around each star, with leader fallback."""
    width = math.ceil(draw.textlength(text, font=text_font)) + 4
    bbox = draw.textbbox((0, 0), text, font=text_font, anchor="lt")
    height = bbox[3] - bbox[1] + 4
    x, y = point
    choices = []
    for step in (0, 8, 16, 28, 44, 64, 88):
        gap = radius + 4 + step * size / 400
        candidates = [
            (x + gap, y - gap - height), (x - gap - width, y - gap - height),
            (x + gap, y + gap), (x - gap - width, y + gap),
            (x + gap, y - height / 2), (x - gap - width, y - height / 2),
            (x - width / 2, y - gap - height), (x - width / 2, y + gap),
        ]
        for tx, ty in candidates:
            tx = min(max(3, tx), size - width - 3)
            ty = min(max(3, ty), size - height - 3)
            box = (tx - 2, ty - 2, tx + width, ty + height)
            label_overlap = sum(overlap_area(box, b) for b in reserved)
            marker_overlap = sum(overlap_area(box, b) for b in markers)
            distance = math.hypot(tx + width / 2 - x, ty + height / 2 - y)
            score = label_overlap * 1000 + marker_overlap * 100 + distance
            choices.append((score, box, tx, ty, step > 0))
    _, box, tx, ty, moved = min(choices, key=lambda item: item[0])
    reserved.append(box)
    return tx, ty, box, moved


def orientation_label(orientation: dict) -> str:
    if orientation["review_flag"]:
        return "Orientation: review"
    if not orientation["identity_is_best"]:
        return "Orientation: marginal alternative"
    if orientation["identity_tied_for_best"]:
        return "Orientation: tied; visually check"
    return "Orientation: identity scores best"


def annotate(root: Path, result: dict, sky: dict, size: int, labels: bool = True) -> Image.Image:
    canvas = Image.new("RGB", (size, size), BG)
    d = ImageDraw.Draw(canvas)
    for unit in (25, 50, 75):
        p = round(unit * size / 100)
        d.line((p, 0, p, size), fill="#dedbcd", width=1)
        d.line((0, p, size, p), fill="#dedbcd", width=1)
    if (root / result["path"]).is_file():
        try:
            with Image.open(root / result["path"]) as im:
                artwork = im.convert("RGBA")
                artwork.thumbnail((size, size), Image.Resampling.LANCZOS)
                canvas.paste(artwork, ((size - artwork.width) // 2, (size - artwork.height) // 2), artwork)
        except (OSError, ValueError):
            d.text((20, size // 2), "Artwork could not be decoded", font=font(18), fill=COLORS["error"])
    d = ImageDraw.Draw(canvas)
    points = [(s["x"] * size / 100, s["y"] * size / 100) for s in result.get("stars", [])]
    if points:
        for a, b in sky.get("l", []):
            if 0 <= a < len(points) and 0 <= b < len(points):
                d.line((*points[a], *points[b]), fill="#728496", width=max(1, size // 400))
    radius = max(4, size // 90)
    label_font = font(max(11, size // 33), True)
    markers = [(x-radius-2, y-radius-2, x+radius+2, y+radius+2) for x, y in points]
    reserved = [(4, 4, size * .28, max(24, size * .05))]
    label_items = []
    for record in result.get("stars", []):
        x, y = points[record["index"]]
        color = COLORS[record["status"]]
        if record["status"] != "on" and record["nearest_primary_mask_chart"][0] is not None:
            mx, my = [v * size / 100 for v in record["nearest_primary_mask_chart"]]
            d.line((x, y, mx, my), fill=color, width=2)
            d.line((mx - 3, my, mx + 3, my), fill=color, width=1)
            d.line((mx, my - 3, mx, my + 3), fill=color, width=1)
        d.ellipse((x - radius, y - radius, x + radius, y + radius), fill=color, outline="#ffffff", width=max(1, size // 350))
        if labels:
            text = str(record["index"])
            tx, ty, box, moved = label_position(d, text, label_font, (x, y), radius, size, reserved, markers)
            label_items.append((text, tx, ty, box, moved, x, y))
    for text, tx, ty, box, moved, x, y in label_items:
        if moved:
            endpoint = (min(max(x, box[0]), box[2]), min(max(y, box[1]), box[3]))
            d.line((x, y, *endpoint), fill="#707b85", width=1)
    for text, tx, ty, box, moved, x, y in label_items:
        d.text((tx, ty), text, anchor="lt", font=label_font, fill=INK, stroke_width=2, stroke_fill=BG)
    d.rectangle((0, 0, size - 1, size - 1), outline="#bfc2ba", width=1)
    d.text((8, 6), "N ↑   E ←", font=font(max(12, size // 30)), fill=INK, stroke_width=1, stroke_fill=BG)
    return canvas


def contact_sheet(root: Path, results: list[dict], data: dict, target: Path, title: str, subtitle: str, columns: int = 4, size: int = 400):
    padding, top, bottom, footer = 24, 110, 38, 75
    rows = math.ceil(len(results) / columns)
    width = padding + columns * (size + padding)
    height = top + rows * (size + footer + padding) + bottom
    sheet = Image.new("RGB", (width, height), BG)
    draw = ImageDraw.Draw(sheet)
    draw.text((padding, 14), title, font=font(30, True), fill=INK)
    draw.text((padding, 55), subtitle, font=font(17), fill=MUTED)
    draw.text((padding, 79), "Green: centre on α≥16    Amber: within 1 chart unit    Red: >1 unit    Numbers: zero-based SKY.s indices", font=font(16), fill=MUTED)
    for n, result in enumerate(results):
        x = padding + (n % columns) * (size + padding)
        y = top + (n // columns) * (size + footer + padding)
        sheet.paste(annotate(root, result, data["sky"].get(result["id"], {}), size), (x, y))
        draw.text((x, y + size + 7), result["name"], font=font(20, True), fill=INK)
        if "counts" in result:
            c = result["counts"]
            draw.text((x, y + size + 35), f"{c['on']}/{result['star_count']} on · {c['near']} near · {c['miss']} miss · min α {result['min_star_alpha']}", font=font(15), fill=MUTED)
            draw.text((x, y + size + 56), orientation_label(result["orientation"]), font=font(14), fill=MUTED)
        else:
            draw.text((x, y + size + 35), "ERROR: see exception report", font=font(16), fill=COLORS["error"])
    draw.text((padding, height - 28), "Uncropped full canvases · north up, east left · diagnostic overlay only; artwork is unchanged", font=font(16), fill=MUTED)
    sheet.save(target, optimize=True)


def serpens_sheet(root: Path, result: dict, data: dict, target: Path):
    size, margin, top = 720, 28, 135
    sheet = Image.new("RGB", (size * 2 + margin * 3, top + size + 135), BG)
    draw = ImageDraw.Draw(sheet)
    draw.text((margin, 20), "Serpens — two figure groups, one chart canvas", font=font(32, True), fill=INK)
    draw.text((margin, 65), "Left: original installed WebP with all 14 figure stars. Right: its alpha≥64 connected components.", font=font(20), fill=MUTED)
    sheet.paste(annotate(root, result, data["sky"]["serpens"], size), (margin, top))
    with Image.open(root / result["path"]) as im:
        alpha = np.asarray(im.convert("RGBA").getchannel("A"))
    labels, count = ndimage.label(alpha >= 64, structure=np.ones((3, 3), dtype=int))
    rgba = np.zeros((*alpha.shape, 4), dtype=np.uint8)
    palette = [(55, 111, 149), (157, 70, 110), (101, 133, 74), (174, 116, 32)]
    _, _, indices = nearest_samples(alpha, np.asarray([s[:2] for s in data["sky"]["serpens"]["s"]]))
    group_ids = sorted(set(int(labels[y, x]) for x, y in indices) - {0})
    for n, cid in enumerate(group_ids):
        rgba[labels == cid, :3] = palette[n % len(palette)]
        rgba[labels == cid, 3] = 220
    extra = (labels > 0) & ~np.isin(labels, group_ids)
    rgba[extra] = [130, 130, 130, 140]
    component = Image.fromarray(rgba).resize((size, size), Image.Resampling.NEAREST)
    xoff = margin * 2 + size
    sheet.paste(component, (xoff, top), component)
    draw = ImageDraw.Draw(sheet)
    for s in result["stars"]:
        x, y = xoff + s["x"] * size / 100, top + s["y"] * size / 100
        draw.ellipse((x-5, y-5, x+5, y+5), fill="#ffffff", outline=INK, width=2)
        draw.text((x+8, y-18), str(s["index"]), font=font(18, True), fill=INK, stroke_width=2, stroke_fill=BG)
    details = result["serpens_alpha_components"]["64"]
    draw.text((margin, top + size + 20), f"Graph groups: {result['graph_components']}", font=font(21), fill=INK)
    draw.text((margin, top + size + 54), f"α≥64 components: {count}; shared component between star groups: {details['shared_components'] or 'none'}.", font=font(20), fill=MUTED)
    draw.text((margin, top + size + 88), "Separation is checked at each threshold in audit.json. No bridging line or recentering is added.", font=font(19), fill=MUTED)
    sheet.save(target, optimize=True)


def sensitivity_sheet(root: Path, result: dict, data: dict, target: Path):
    """A separate diagnostic; it never changes source art or primary results."""
    size, margin, top = 960, 28, 145
    with Image.open(root / result["path"]) as im:
        alpha = np.asarray(im.convert("RGBA").getchannel("A"))
    points = np.asarray([[s["x"], s["y"]] for s in result["stars"]])
    values, distances, nearest = MaskMeasure(alpha, 64).measure(points)
    alternate = {**result, "stars": [dict(s) for s in result["stars"]]}
    for index, record in enumerate(alternate["stars"]):
        record["status"] = "on" if values[index] >= 64 else "near" if distances[index] <= NEAR_UNITS else "miss"
        record["nearest_primary_mask_chart"] = [finite(v) for v in nearest[index]]
    off = [s for s in alternate["stars"] if s["status"] != "on"]
    sheet = Image.new("RGB", (size + margin * 2, top + size + 90 + len(off) * 28), BG)
    draw = ImageDraw.Draw(sheet)
    draw.text((margin, 20), f"{result['name']} — faint-wash sensitivity", font=font(31, True), fill=INK)
    draw.text((margin, 64), "This sheet colours stars at α≥64, a stronger secondary threshold.", font=font(21), fill=MUTED)
    primary = result["counts"]
    draw.text((margin, 96), f"Primary α≥16: {primary['on']}/{result['star_count']} on; {primary['near']} near; {primary['miss']} miss. Secondary: amber near, red miss.", font=font(18), fill=MUTED)
    sheet.paste(annotate(root, alternate, data["sky"][result["id"]], size), (margin, top))
    draw = ImageDraw.Draw(sheet)
    draw.text((margin, top + size + 16), "Zero-based SKY.s indices · original full canvas · nearest-mask cross uses α64", font=font(19), fill=MUTED)
    for n, star in enumerate(off):
        gap = star['distances_chart_units']['64']
        distance_text = f"{gap:.3f} chart units away" if gap is not None else "absent (empty mask)"
        draw.text((margin, top + size + 52 + n * 28), f"s[{star['index']}]: alpha {star['alpha']}/255; nearest α≥64 is {distance_text}.", font=font(21, True), fill=INK)
    sheet.save(target, optimize=True)


def source_metadata(root: Path) -> dict:
    paths = ["js/data-sky.js", "js/data-heavens.js", "js/app.js", "dropins/slots.json", "dropins/manifest.json", "dropins/WANTED.md", "tools/audit-constellation-drawings.py"]
    try:
        revision = command(["git", "rev-parse", "HEAD"], root)
        changes = command(["git", "status", "--porcelain", "--untracked-files=no", "--", *paths, "art/vellum/constellations", "art/vellum/zodiac"], root)
    except (OSError, subprocess.CalledProcessError):
        revision, changes = None, "not a git checkout"
    return {"git_revision": revision, "tracked_input_changes": changes,
            "sha256": {p: sha256(root / p) for p in paths if (root / p).is_file()},
            "versions": {"python": platform.python_version(), "pillow": PIL.__version__, "numpy": np.__version__, "scipy": scipy.__version__, "node": command(["node", "--version"], root)}}


def preflight(root: Path, data: dict) -> tuple[list[str], dict]:
    errors = []
    ids = [c["id"] for c in data["constellations"]]
    if len(ids) != 88 or len(set(ids)) != 88:
        errors.append(f"Expected 88 unique constellations; got {len(ids)} entries / {len(set(ids))} unique")
    if set(ids) != set(data["sky"]):
        errors.append(f"SKY roster mismatch: missing {sorted(set(ids)-set(data['sky']))}; extra {sorted(set(data['sky'])-set(ids))}")
    signs = [c["id"] for c in data["constellations"] if c.get("sign")]
    if len(signs) != 12 or set(signs) != set(data["signs"]):
        errors.append("c.sign and STAR_SIGNS do not agree on the 12 zodiac drawings")
    app = (root / "js/app.js").read_text()
    if not re.search(r'const drawingFor\s*=\s*c\s*=>\s*\(c\.sign\s*\?\s*"art/vellum/zodiac/"\s*:\s*"art/vellum/constellations/"\)\s*\+\s*c\.id\s*\+\s*"\.webp"', app):
        errors.append("App drawingFor mapping changed; update audit resolver before trusting results")
    if 'preserveAspectRatio="xMidYMid meet"' not in app:
        errors.append("App image preserveAspectRatio changed; update audit mapping")
    manifest = json.loads((root / "dropins/manifest.json").read_text())
    # Image slots are deliberately absent from manifest.json: app uses drawingFor.
    wanted = (root / "dropins/WANTED.md").read_text()
    counts = re.findall(r"## (Star chart drawings[^\n]*?|Star sign drawings) \((\d+) of (\d+) missing\)", wanted)
    wanted_summary = [{"title": title, "missing": int(missing), "total": int(total)} for title, missing, total in counts]
    if len(wanted_summary) != 2:
        errors.append("Cannot read both drawing counts from WANTED.md")
    elif sorted(x["total"] for x in wanted_summary) != [12, 76]:
        errors.append("WANTED drawing totals do not equal 76 + 12")
    expected_paths = {f"art/vellum/{'zodiac' if c.get('sign') else 'constellations'}/{c['id']}.webp" for c in data["constellations"]}
    installed = {str(p.relative_to(root)) for sub in ("constellations", "zodiac") for p in (root / "art/vellum" / sub).glob("*.webp")}
    inventory = {"roster": len(ids), "zodiac": len(signs), "constellation": len(ids)-len(signs),
                 "expected_installed": sorted(expected_paths), "unexpected_installed": sorted(installed-expected_paths),
                 "missing_installed": sorted(expected_paths-installed), "wanted_counts": wanted_summary,
                 "manifest_slots": sorted(manifest.get("slots", {})),
                 "manifest_note": "Drawing URLs are resolved by js/app.js drawingFor(c), not manifest image entries."}
    for row in wanted_summary:
        kind = "zodiac" if row["total"] == 12 else "constellations"
        actual = sum(1 for p in expected_paths-installed if f"/{kind}/" in p)
        if row["missing"] != actual:
            errors.append(f"WANTED reports {row['missing']} missing in {kind}, but {actual} installed URLs are missing")
    return errors, inventory


def write_csv(output: Path, results: list[dict]):
    fields = ["constellation", "name", "path", "index", "label", "x", "y", "native_x", "native_y", "sample_x", "sample_y", "alpha", "status", "severe", "graph_component"] + [f"distance_alpha_{t}_chart_units" for t in THRESHOLDS] + [f"distance_alpha_{t}_native_pixels" for t in THRESHOLDS]
    with (output / "stars.csv").open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=fields, lineterminator="\n")
        writer.writeheader()
        for result in results:
            for star in result.get("stars", []):
                row = {k: star[k] for k in fields if k in star}
                row.update({"constellation": result["id"], "name": result["name"], "path": result["path"]})
                for t in THRESHOLDS:
                    row[f"distance_alpha_{t}_chart_units"] = star["distances_chart_units"][str(t)]
                    row[f"distance_alpha_{t}_native_pixels"] = star["distances_native_pixels"][str(t)]
                writer.writerow(row)


def write_report(output: Path, audit: dict):
    results, summary = audit["drawings"], audit["summary"]
    lines = ["# Vellum constellation drawing audit", "",
             f"Source revision: `{audit['source']['git_revision']}`. Input SHA-256 hashes and tool versions are in [audit.json](audit.json).", "",
             "## Result", "",
             f"- **{summary['installed_drawings']}/88 installed drawings decoded**, covering {summary['figure_stars']} figure stars.",
             f"- At the primary alpha threshold **16/255**: **{summary['on']} star centres on the mask**, **{summary['near']} near**, **{summary['miss']} misses**.",
             f"- Structural errors: **{summary['structural_errors']}**. Orientation review flags: **{summary['orientation_review_flags']}**. Serpens separation flags: **{summary['serpens_separation_review_flags']}**.",
             f"- Identity ties with another orientation for **{summary['orientation_ties']}** drawings at alpha 64; these are explicitly ambiguous, not proven oriented by alpha alone.", "",
             "## What was measured", "",
             "The roster is `CONSTELLATIONS` in `js/data-heavens.js`, cross-checked with all keys in `SKY` and `STAR_SIGNS`. "
             "The actual app resolver uses `c.sign` to select `art/vellum/zodiac/<id>.webp` or `art/vellum/constellations/<id>.webp`. "
             "These installed WebPs are the audit inputs; originals or pending incoming PNGs are not substituted. "
             "The generated manifest lists dynamic text slots, not these drawing URLs. WANTED's two drawing inventories are checked against files.", "",
             "Only `SKY[id].s` figure stars are tested. Background stars in `f` and `sky/<id>.json` are intentionally excluded. "
             "The chart's full 0–100 coordinate square is mapped to the original image canvas using SVG `xMidYMid meet`, north up and east left. "
             "Nothing is cropped to alpha bounds, mirrored, rotated, resized in place or fitted to the figure before measuring. "
             "A square canvas uses `(x × width / 100, y × height / 100)`; rectangular canvases retain centred letterboxing. "
             "Native alpha samples use nearest pixel, with halves rounded up. That exact convention appears in every CSV record; browser filtering can differ by less than one native pixel.", "",
             "**On** means the sampled centre alpha is at least 16/255. **Near** means it is below 16 but the nearest alpha≥16 native pixel centre is at most 1 chart unit away. "
             "**Miss** means that distance exceeds 1 unit, with >2 units marked severe. Near never becomes a centre-on-mask pass. "
             "One chart unit is 1% of the SVG width, or 10.24 pixels on a 1024-square canvas. "
             "Distances are computed on the native raster, then normalised to chart units. At thresholds 1, 16, 64 and 128, the output records exact sampled alpha and nearest-mask distance. "
             "Threshold 16 retains faint wash while excluding near-transparent residue; the stronger thresholds expose sensitivity. This is a geometric alpha test, not proof that a star lies on the correct anatomical feature.", "",
             "Orientation is compared with the eight square symmetries at alpha 64. The identity should score at least as well as alternatives. "
             "A meaningful improvement by another transform is flagged for visual review, never applied automatically. Several transforms can cover the same sparse stars. "
             "Ties, figures with broad silhouettes, and named body-part placement still require the accompanying visual sheets. "
             "Transform names describe a hypothetical artwork transform; the computation samples the alpha mask through that transform's inverse map. "
             "The source data, published stars and contact-sheet coordinates remain unchanged.", "", "## Threshold sensitivity", "",
             "| Alpha threshold | Centres on mask | Near (≤1 unit) | Miss (>1 unit) |", "|---|---:|---:|---:|"]
    for t in THRESHOLDS:
        counts = summary["threshold_checks"][str(t)]
        lines.append(f"| {t}/255 | {counts['on']} | {counts['near']} | {counts['miss']} |")
    lines += ["", "## Exceptions", ""]
    errors = audit["errors"] + [f"{r['name']}: {e}" for r in results for e in r["errors"]]
    if errors:
        lines += [f"- {e}" for e in errors] + [""]
    stars_off = [(r, s) for r in results for s in r.get("stars", []) if s["status"] != "on"]
    if stars_off:
        lines += ["| Drawing | SKY.s index | Centre alpha | Distance (units) | Finding |", "|---|---:|---:|---:|---|"]
        for r, s in stars_off:
            lines.append(f"| {r['name']} | {s['index']} | {s['alpha']} | {s['distances_chart_units']['16']} | {s['status']} |")
    else:
        lines += ["No primary alpha-mask alignment exceptions: every sampled figure-star centre is on alpha≥16."]
    sensitive = [(r, s) for r in results for s in r.get("stars", []) if s["alpha"] < 64]
    if sensitive:
        lines += ["", "### Faint-wash sensitivity (alpha below 64)", "", "These pass the primary threshold but deserve visual review; they are not hidden or automatically marked failures.", "",
                  "| Drawing | SKY.s index | Alpha | Nearest alpha≥64 (chart units) |", "|---|---:|---:|---:|"]
        lines += [f"| {r['name']} | {s['index']} | {s['alpha']} | {s['distances_chart_units']['64']} |" for r, s in sensitive]
        if any(r["id"] == "pisces" for r, _ in sensitive):
            lines += ["", "[Pisces sensitivity detail](pisces-detail.png) highlights the alpha-64 result while retaining the original canvas."]
    orientation = [r for r in results if r.get("orientation", {}).get("review_flag")]
    lines += ["", "### Orientation", ""]
    if orientation:
        lines += [f"- {r['name']}: best {', '.join(r['orientation']['best_transforms'])}; +{r['orientation']['on_star_gain']} centre matches. Inspect before changing art." for r in orientation]
    else:
        lines += ["No alternative transform meaningfully improves the identity. No orientation correction was applied."]
    ties = [r["name"] for r in results if r.get("orientation", {}).get("identity_tied_for_best")]
    if ties:
        lines += ["", "Identity tied for best: " + ", ".join(ties) + "."]
    serpens = next((r for r in results if r["id"] == "serpens"), None)
    lines += ["", "## Serpens: separate figures", ""]
    if serpens and "serpens_alpha_components" in serpens:
        if serpens["serpens_separation_review"]["review_flag"]:
            lines += [f"- **Review:** {reason}" for reason in serpens["serpens_separation_review"]["reasons"]] + [""]
        lines += [f"Figure-star graph groups: `{serpens['graph_components']}`. Each is measured independently on the same original canvas. "
                  "The alpha components use 8-neighbour connectivity; microscopic specks are counted separately from components occupying at least 0.1% of the canvas.", "",
                  "| Alpha | Components | Components ≥0.1% | Separate groups at star positions | Shared components |", "|---|---:|---:|---|---|"]
        for threshold, detail in serpens["serpens_alpha_components"].items():
            lines.append(f"| {threshold} | {detail['eight_connected_components']} | {detail['components_at_least_0_1_percent_canvas']} | {detail['separate_at_star_locations']} | {detail['shared_components'] or 'None'} |")
        independent = serpens["serpens_alpha_components"]["64"]["separate_at_star_locations"]
        lines += ["", "[Serpens detail sheet](serpens-detail.png). " +
                  ("The two groups remain independently identifiable at alpha 64." if independent else "The separation test needs visual review; see the component results above.") +
                  " No connector is manufactured across the gap."]
    else:
        lines += ["Serpens could not be measured; see structural errors."]
    lines += ["", "## Narrow instruments", "",
              "These receive the same thresholds and full-canvas mapping as every other drawing. No dilation, silhouette filling or convex hull can hide a gap in an instrument. "
              "The numbered instrument sheet makes thin shafts, strings, legs and open frames reviewable.", "",
              "| Drawing | Stars on/total | Minimum alpha | α≥64 centres | Max primary gap |", "|---|---:|---:|---:|---:|"]
    for r in results:
        if r["instrument_review"] and "counts" in r:
            lines.append(f"| {r['name']} | {r['counts']['on']}/{r['star_count']} | {r['min_star_alpha']} | {r['threshold_checks']['64']['on']}/{r['star_count']} | {r['max_distance_units']} |")
    lines += ["", "[Instrument contact sheet](instruments.png).", "", "## Every drawing", "",
              "| Drawing | Canvas | Stars on/total | Near | Miss | Min alpha | Orientation at α64 |", "|---|---|---:|---:|---:|---:|---|"]
    for r in results:
        if "counts" not in r:
            lines.append(f"| {r['name']} | — | — | — | — | — | Error |")
            continue
        ori = r["orientation"]
        note = "Review" if ori["review_flag"] else "Marginal alternative" if not ori["identity_is_best"] else "Identity tied" if ori["identity_tied_for_best"] else "Identity best"
        lines.append(f"| {r['name']} | {r['width']}×{r['height']} | {r['counts']['on']}/{r['star_count']} | {r['counts']['near']} | {r['counts']['miss']} | {r['min_star_alpha']} | {note} |")
    lines += ["", "## Files and reuse", "", "- [All per-star measurements (CSV)](stars.csv)", "- [Machine-readable report and source hashes](audit.json)"]
    lines += [f"- [Contact sheet {n + 1}](contact-sheet-{n + 1:02d}.png)" for n in range(math.ceil(len(results) / 16))]
    lines += ["", "From the repository root:", "", "```sh", "python -m pip install -r tools/requirements-constellation-audit.txt", "python tools/audit-constellation-drawings.py --self-test", "python tools/audit-constellation-drawings.py --strict", "```", "",
              "Node.js must be available to read the app's JavaScript data in a sandboxed VM. The default output is `docs/constellation-audit/`; use `--output` for another directory and `--root` for another checkout. "
              "Ordinary mode returns nonzero for structural errors. `--strict` also returns nonzero if any star is near or misses the primary mask, if a meaningful orientation concern is found, or if Serpens's two groups fail separation at alpha 16/64. "
              "Faint-wash sensitivity and orientation ties remain visible findings, not automatic failures. "
              "The script does not alter astronomy, drawings or app code. Reruns overwrite only the named audit files.", "",
              "The audit validates the checked-out assets and chart mapping. It does not itself claim an HTTP request succeeded, a browser decoded every URL, or GitHub Pages deployed this revision; those publication checks must be performed separately.", ""]
    (output / "exception-report.md").write_text("\n".join(lines), encoding="utf-8")


def self_test():
    # Synthetic shapes exercise geometry rather than reasserting implementation.
    rectangular = np.zeros((100, 200), dtype=np.uint8)
    rectangular[50, 100] = 255
    points = np.array([[50., 50.], [50., 10.], [0., 50.]])
    assert np.allclose(chart_to_pixels(points, 200, 100), [[100, 50], [100, -30], [0, 50]])
    measure = MaskMeasure(rectangular, 16)
    alpha, distances, _ = measure.measure(points)
    assert list(alpha) == [255, 0, 0] and np.allclose(distances, [0, 40, 50])
    canvas = np.zeros((100, 100), dtype=np.uint8)
    fixture = np.array([[10., 20.], [25., 30.], [15., 60.], [30., 85.]])
    for x, y in fixture.astype(int):
        canvas[y, x] = 200
    mirrored = np.fliplr(canvas)
    # fliplr pixel centres uses width-1 rather than chart width; move the source
    # by one pixel to create an exact x->100-x test on the defined chart grid.
    mirrored = np.roll(mirrored, 1, axis=1)
    assert orientation_check(fixture, MaskMeasure(mirrored, 64))["best_transforms"] == ["mirror_east_west"]
    assert orientation_check(fixture, MaskMeasure(mirrored, 64))["review_flag"]
    empty = MaskMeasure(np.zeros((20, 20), dtype=np.uint8), 16)
    assert np.isinf(empty.measure(np.array([[50., 50.]]))[1][0])
    assert graph_components([0, 1, 2, 3], [[0, 1], [2, 3]]) == [[0, 1], [2, 3]]
    assert status(16, 0) == "on" and status(0, 1) == "near" and status(0, 1.001) == "miss"
    with tempfile.TemporaryDirectory(prefix="vellum-audit-test-") as tmp:
        root = Path(tmp)
        con = {"id": "fixture", "name": "Fixture"}
        sky = {"s": [[50, 50, 1, 1]], "l": [], "n": []}
        assert "missing" in audit_one(root, con, sky)["errors"][0].lower()
        file = root / "art/vellum/constellations/fixture.webp"
        file.parent.mkdir(parents=True)
        file.write_bytes(b"not a webp")
        assert "decode" in audit_one(root, con, sky)["errors"][0]
        Image.new("RGB", (20, 20), "white").save(file, format="WEBP", lossless=True)
        opaque = audit_one(root, con, sky)
        assert "No alpha channel" in opaque["errors"] and any("opaque" in e for e in opaque["errors"])
        Image.new("RGBA", (20, 20), (0, 0, 0, 0)).save(file, format="WEBP", lossless=True)
        assert any("No visible figure" in e for e in audit_one(root, con, sky)["errors"])
        con = {"id": "serpens", "name": "Serpens"}
        sky = {"s": [[30, 30, 1, 1], [70, 70, 1, 1]], "l": [], "n": []}
        file = file.with_name("serpens.webp")
        im = Image.new("RGBA", (100, 100), (0, 0, 0, 0))
        brush = ImageDraw.Draw(im)
        brush.rectangle((20, 20, 40, 40), fill=(80, 60, 40, 200))
        brush.rectangle((60, 60, 80, 80), fill=(80, 60, 40, 200))
        im.save(file, format="WEBP", lossless=True)
        assert not audit_one(root, con, sky)["serpens_separation_review"]["review_flag"]
        bridge = im.copy()
        ImageDraw.Draw(bridge).line((30, 30, 70, 70), fill=(80, 60, 40, 200), width=2)
        bridge.save(file, format="WEBP", lossless=True)
        assert audit_one(root, con, sky)["serpens_separation_review"]["review_flag"]
        brush.rectangle((10, 65, 20, 75), fill=(80, 60, 40, 200))
        im.save(file, format="WEBP", lossless=True)
        assert audit_one(root, con, sky)["serpens_separation_review"]["review_flag"]
    print("Synthetic checks passed: mapping/letterbox, native distance, mirror detection, empty mask, graph separation, near/miss boundary, missing/corrupt file, opaque/no-alpha/transparent canvas, Serpens bridge and extra component.")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--output", type=Path, default=None)
    parser.add_argument("--strict", action="store_true")
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--no-sheets", action="store_true", help="Skip PNG generation for a quick machine check")
    args = parser.parse_args()
    if args.self_test:
        self_test()
        return 0
    root = args.root.resolve()
    output = args.output.resolve() if args.output else root / "docs/constellation-audit"
    try:
        data = load_data(root)
        errors, inventory = preflight(root, data)
        source = source_metadata(root)
    except (OSError, ValueError, subprocess.CalledProcessError) as exc:
        print(f"Audit setup failed: {exc}", file=sys.stderr)
        return 2
    results = []
    for constellation in sorted(data["constellations"], key=lambda c: c["name"]):
        if constellation["id"] not in data["sky"]:
            results.append({"id": constellation["id"], "name": constellation["name"], "path": "", "instrument_review": False, "errors": ["Missing SKY data"]})
        else:
            results.append(audit_one(root, constellation, data["sky"][constellation["id"]]))
    summary = {"installed_drawings": sum("width" in r for r in results),
               "figure_stars": sum(r.get("star_count", 0) for r in results),
               "structural_errors": len(errors) + sum(len(r["errors"]) for r in results),
               "orientation_review_flags": sum(r.get("orientation", {}).get("review_flag", False) for r in results),
               "orientation_ties": sum(r.get("orientation", {}).get("identity_tied_for_best", False) for r in results),
               "serpens_separation_review_flags": sum(r.get("serpens_separation_review", {}).get("review_flag", False) for r in results),
               **{key: sum(r.get("counts", {}).get(key, 0) for r in results) for key in ("on", "near", "miss")},
               "threshold_checks": {str(t): {key: sum(r.get("threshold_checks", {}).get(str(t), {}).get(key, 0) for r in results) for key in ("on", "near", "miss")} for t in THRESHOLDS}}
    audit = {"schema_version": SCHEMA_VERSION, "source": source,
             "settings": {"primary_alpha": PRIMARY_ALPHA, "alpha_thresholds": list(THRESHOLDS), "near_chart_units": NEAR_UNITS, "severe_chart_units": SEVERE_UNITS, "orientation_alpha": 64, "sampling": "native nearest pixel, round half up; xMidYMid meet; no crop"},
             "inventory": inventory, "summary": summary, "errors": errors, "drawings": results}
    output.mkdir(parents=True, exist_ok=True)
    (output / "audit.json").write_text(json.dumps(audit, indent=2, ensure_ascii=False, allow_nan=False) + "\n", encoding="utf-8")
    write_csv(output, results)
    write_report(output, audit)
    if not args.no_sheets:
        for start in range(0, len(results), 16):
            page = start // 16 + 1
            contact_sheet(root, results[start:start+16], data, output / f"contact-sheet-{page:02d}.png", f"Vellum · constellation audit · {page}/6", f"Installed WebPs · alphabetical {start+1}–{min(start+16, len(results))} of {len(results)} · figure stars only")
        contact_sheet(root, [r for r in results if r["instrument_review"]], data, output / "instruments.png", "Vellum · narrow instruments", "Full-canvas audit: thin shafts and open frames use the same threshold and distance rules")
        serpens = next((r for r in results if r["id"] == "serpens" and "serpens_alpha_components" in r), None)
        if serpens:
            serpens_sheet(root, serpens, data, output / "serpens-detail.png")
        pisces = next((r for r in results if r["id"] == "pisces" and "stars" in r), None)
        if pisces:
            sensitivity_sheet(root, pisces, data, output / "pisces-detail.png")
    print(json.dumps(summary, indent=2))
    print(f"Audit output: {output}")
    strict_fail = args.strict and (summary["near"] or summary["miss"] or summary["orientation_review_flags"] or summary["serpens_separation_review_flags"])
    return 1 if summary["structural_errors"] or strict_fail else 0


if __name__ == "__main__":
    sys.exit(main())
