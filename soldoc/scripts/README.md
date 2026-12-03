# Soldoc regeneration

`regenerate-soldoc.ps1` validates and rebuilds the BaseCamp benchmark and
BrandBrain outputs using the locally installed Claude skill scripts. It does
not install or download anything.

Preview the resolved tools and commands without writing generated files:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\regenerate-soldoc.ps1 -DryRun
```

Run the strict BrandBrain audit only:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\regenerate-soldoc.ps1 -Mode audit
```

Rebuild the benchmark HTML and PDF after its data JSON has been updated:

```powershell
node .\scripts\build-remediation-benchmark.mjs
powershell -ExecutionPolicy Bypass -File .\scripts\regenerate-soldoc.ps1 -Mode benchmark
```

The benchmark builder preserves the frozen competitor evidence and rewrites the
BaseCamp remediation score, dimension cards, fixes and decisions. To override
the default mobile score of `7`, pass source JSON, output JSON, then `6` or `7`:

```powershell
node .\scripts\build-remediation-benchmark.mjs <source.json> <output.json> 6
```

Rebuild the BrandBrain SVG and PDF after its Markdown, manifest, and mind-map
data have been updated and pass the strict audit:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\regenerate-soldoc.ps1 -Mode brandbrain
```

Use `-SkipPdf` when only JSON/Markdown validation and HTML/SVG generation are
needed. The script deliberately stops on benchmark schema errors, strict
BrandBrain audit warnings, missing inputs, or missing generated outputs.

For final PDF quality assurance, render every page plus 2x2 contact sheets:

```powershell
$env:PYTHONPATH = "<workspace>\tmp\pdf-tools"
python .\scripts\render-pdf-qa.py <report.pdf> <workspace>\tmp\pdfs\report-name
```

Inspect every contact-sheet PNG and use the generated `audit.json` to catch
blank pages, page-count drift and text-extraction failures.
