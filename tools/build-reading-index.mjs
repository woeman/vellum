#!/usr/bin/env node
/* Builds js/data-reading.js: word counts for every prose file the app links to, so lists can show reading time
   without downloading each story. Run from the repo root: node tools/build-reading-index.mjs [--check]
   --check exits 1 when js/data-reading.js is out of date. A story with no entry still works: the reader counts
   its words when it opens. */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["stories", "echoes", "dropins/stories"];
const files = [];
const walk = dir => {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".md")) files.push(p.split("\\").join("/"));
  }
};
roots.forEach(walk);

const words = text => (text.replace(/^#.*$/gm, " ").replace(/[*_>#`]/g, " ").match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
const map = {};
for (const f of files) map[f] = words(readFileSync(f, "utf8"));

const out = `/* Made by tools/build-reading-index.mjs. Do not edit by hand. Word counts of the prose files, for reading times. */
const READING_WORDS = ${JSON.stringify(map, null, 1)};
`;
const target = "js/data-reading.js";
if (process.argv.includes("--check")) {
  const cur = existsSync(target) ? readFileSync(target, "utf8") : "";
  if (cur !== out) { console.error(`${target} is out of date. Run: node tools/build-reading-index.mjs`); process.exit(1); }
  console.log(`${target} is current (${files.length} files).`);
} else {
  writeFileSync(target, out);
  console.log(`Wrote ${target}: ${files.length} files, ${Object.values(map).reduce((a, b) => a + b, 0)} words.`);
}
