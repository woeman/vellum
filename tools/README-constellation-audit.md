# Automatic constellation checks

The [Constellation audit workflow](../.github/workflows/constellation-audit.yml) runs the existing alpha-mask validator against all 88 installed Heavens drawings.

## When it runs

- On pull requests that change installed or incoming constellation drawings, star data, the renderer, styles, the drop-in converter or inventory, or the validator and its workflow.
- On the same relevant changes pushed to `main`.
- From **Actions → Constellation audit → Run workflow**.
- After **Drop-ins** successfully completes on `main` in this repository. This final run checks current `main`, including converted WebPs. GitHub does not start another push workflow for the conversion commit made with `GITHUB_TOKEN`; the completion trigger covers that step of the existing publishing pipeline. See [GitHub's token-trigger rules](https://docs.github.com/en/actions/concepts/security/github_token) and [workflow_run documentation](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_run).

The workflow uses read-only repository permissions and does not retain checkout credentials. It does not import content, commit generated files, change branch protections, or publish the site. The post-conversion trigger accepts only a successful run from this repository's `main`, and explicitly checks out current `main`; it does not execute a fork's workflow-run head.

## What passes or fails

Each run installs the validator dependencies, checks JavaScript syntax and the drawing-loading regression test, exercises the validator's synthetic geometry and error-handling checks, then runs:

```sh
python tools/audit-constellation-drawings.py --strict --no-sheets \
  --output "$RUNNER_TEMP/vellum-constellation-audit"
```

The gate fails for missing or undecodable artwork, unusable alpha masks, mismatched inventory or chart data, primary-threshold star centres that are near or outside the figure, meaningful orientation concerns, or failed separation of Serpens's two groups. Faint-wash sensitivity at stronger alpha thresholds and orientation ties remain visible findings; they do not become automatic failures. The [audit's measurement contract](../docs/constellation-audit/exception-report.md#what-was-measured) explains the distinction.

The audit reads the WebPs the app installs. An incoming-only pull request therefore checks the currently installed atlas; its newly converted drawing is measured by the follow-up run after Drop-ins completes. This is an automated regression check, not a replacement for reviewing a new illustration's anatomy or meaning. CSS changes trigger the audit, but this script does not render a browser screenshot or prove visual styling.

## Finding the results

Open the workflow run's summary for counts and the exact checked-out revision. Download its `constellation-audit-<run id>-<attempt>` artifact for `exception-report.md`, `audit.json`, `stars.csv` and logs. Artifacts are retained for 14 days.

Successful runs omit PNG generation for speed. If the strict audit fails, a second pass attempts to generate annotated contact sheets, including Serpens, narrow instruments and Pisces sensitivity details. The original failed step stays failed. Setup or self-test failures still preserve available logs and a readable summary. Sheet links in the generated report work when the diagnostic PNGs are present.

Outputs go to runner temporary storage. The historical report and contact sheets checked into `docs/constellation-audit/` remain unchanged.

## Running it locally

Use Python 3.10 or newer and Node.js. The CI environment selects Python 3.12 and Node.js 24.

```sh
python -m pip install -r tools/requirements-constellation-audit.txt
node --check js/app.js
node tools/test-heavens-loading.mjs
python tools/audit-constellation-drawings.py --self-test
python tools/audit-constellation-drawings.py --strict --output /tmp/vellum-constellation-audit
```

Omit `--no-sheets` to generate all visual evidence locally. The output option keeps local reruns separate from the checked-in audit documents.

## Maintaining the workflow

Official actions are pinned to full commit SHAs, with release versions beside them. They were verified against their official release and tag endpoints on 14 December 2026:

| Action | Release |
|---|---|
| Checkout | [v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1) |
| Setup Python | [v7.1.0](https://github.com/actions/setup-python/releases/tag/v7.1.0) |
| Setup Node.js | [v7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0) |
| Upload Artifact | [v7.0.2](https://github.com/actions/upload-artifact/releases/tag/v7.0.2) |

When updating an action, verify the corresponding official release and commit before replacing the pin. Keep the workflow's permissions read-only. If the renderer's path resolver or canvas mapping changes, update the validator to match before interpreting its results.

The workflow supplies a check result; it does not make that result a required branch-protection check. Path-filtered workflows can be skipped for unrelated changes, so assess the repository's required-check policy separately before requiring this workflow for every pull request.
