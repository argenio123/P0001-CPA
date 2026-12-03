[CmdletBinding()]
param(
    [ValidateSet("all", "benchmark", "brandbrain", "audit")]
    [string]$Mode = "all",
    [switch]$DryRun,
    [switch]$SkipPdf,
    [string]$BenchmarkData,
    [string]$BenchmarkHtml,
    [string]$BenchmarkPdf,
    [string]$BrainDir
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$soldocDir = Split-Path -Parent $PSScriptRoot
$basecampCodeDir = Split-Path -Parent $soldocDir
$workspaceDir = Split-Path -Parent $basecampCodeDir

if (-not $BenchmarkData) {
    $BenchmarkData = Join-Path $soldocDir "benchmark\BaseCamp-Site-Benchmark-Remediation-2Dec-data.json"
}
if (-not $BenchmarkHtml) {
    $BenchmarkHtml = Join-Path $soldocDir "benchmark\BaseCamp-Site-Benchmark-Remediation-2Dec.html"
}
if (-not $BenchmarkPdf) {
    $BenchmarkPdf = Join-Path $soldocDir "benchmark\BaseCamp-Site-Benchmark-Remediation-2Dec.pdf"
}
if (-not $BrainDir) {
    $BrainDir = Join-Path $soldocDir "brand\brand-brain"
}

function Resolve-Python {
    $fileCandidates = @(
        (Join-Path $workspaceDir "camsur_uptown_code\camsur_uptown_automation\.venv\Scripts\python.exe"),
        (Join-Path $workspaceDir "proyekto_tracker_code\P0019\proyektoBE\.venv\Scripts\python.exe")
    )
    foreach ($path in $fileCandidates) {
        if ([System.IO.File]::Exists($path)) {
            return $path
        }
    }

    $commandCandidates = @("python3", "python")
    foreach ($name in $commandCandidates) {
        $command = Get-Command $name -ErrorAction SilentlyContinue
        if ($command -and $command.Source) {
            return $command.Source
        }
    }

    throw "No usable Python interpreter was found. No download is attempted by this script."
}

function Find-SkillScript {
    param(
        [Parameter(Mandatory)] [string]$Name,
        [Parameter(Mandatory)] [string]$SkillPattern
    )

    $pluginRoot = Join-Path $env:USERPROFILE ".claude\plugins"
    if (-not [System.IO.Directory]::Exists($pluginRoot)) {
        throw "Claude plugin folder not found: $pluginRoot"
    }

    $matches = @(
        Get-ChildItem -LiteralPath $pluginRoot -Filter $Name -File -Recurse -ErrorAction SilentlyContinue |
            Where-Object { $_.FullName -match $SkillPattern } |
            Sort-Object LastWriteTime -Descending
    )
    if ($matches.Count -eq 0) {
        throw "Could not find $Name under $pluginRoot for pattern $SkillPattern"
    }
    return $matches[0].FullName
}

function Format-Command {
    param([string]$Executable, [string[]]$Arguments)
    $quoted = @($Executable) + $Arguments | ForEach-Object {
        if ($_ -match '[\s"]') { '"' + ($_ -replace '"', '\"') + '"' } else { $_ }
    }
    return ($quoted -join " ")
}

function Invoke-Checked {
    param(
        [Parameter(Mandatory)] [string]$Executable,
        [Parameter(Mandatory)] [string[]]$Arguments,
        [Parameter(Mandatory)] [string]$Label
    )

    Write-Host "[$Label] $(Format-Command -Executable $Executable -Arguments $Arguments)"
    if ($DryRun) {
        return
    }

    & $Executable @Arguments
    # Windows GUI executables such as chrome.exe can leave LASTEXITCODE unset
    # even when headless printing succeeds. Their caller verifies the expected
    # output file immediately afterwards.
    if ($null -ne $LASTEXITCODE -and $LASTEXITCODE -ne 0) {
        throw "$Label failed with exit code $LASTEXITCODE"
    }
}

function Assert-InputFile {
    param([string]$Path, [string]$Label)
    if (-not [System.IO.File]::Exists($Path)) {
        throw "$Label not found: $Path"
    }
}

function Assert-OutputFile {
    param([string]$Path, [string]$Label, [int]$WaitSeconds = 0)
    if ($DryRun) {
        return
    }
    $deadline = [DateTime]::UtcNow.AddSeconds($WaitSeconds)
    while (-not [System.IO.File]::Exists($Path) -and [DateTime]::UtcNow -lt $deadline) {
        Start-Sleep -Milliseconds 250
    }
    if (-not [System.IO.File]::Exists($Path)) {
        throw "$Label was not produced: $Path"
    }
    if ((Get-Item -LiteralPath $Path).Length -eq 0) {
        throw "$Label is empty: $Path"
    }
}

$python = Resolve-Python
$benchmarkBuilder = Find-SkillScript -Name "build_report.py" -SkillPattern '[\\/]site-benchmark(?:~g2)?[\\/]skills[\\/]site-benchmark[\\/]scripts[\\/]build_report\.py$'
$brainAudit = Find-SkillScript -Name "brain_audit.py" -SkillPattern '[\\/]brand-brain[\\/]skills[\\/]brand-brain[\\/]scripts[\\/]brain_audit\.py$'
$mindmapBuilder = Find-SkillScript -Name "mindmap.py" -SkillPattern '[\\/]brand-brain[\\/]skills[\\/]brand-brain[\\/]scripts[\\/]mindmap\.py$'
$brainPdfBuilder = Find-SkillScript -Name "build_pdf.py" -SkillPattern '[\\/]brand-brain[\\/]skills[\\/]brand-brain[\\/]scripts[\\/]build_pdf\.py$'

Write-Host "Python: $python"
Write-Host "Benchmark builder: $benchmarkBuilder"
Write-Host "BrandBrain tools: $(Split-Path -Parent $brainAudit)"

if ($Mode -in @("all", "benchmark")) {
    Assert-InputFile -Path $BenchmarkData -Label "Benchmark data"
    Invoke-Checked -Executable $python -Arguments @($benchmarkBuilder, $BenchmarkData, $BenchmarkHtml) -Label "benchmark-html"
    Assert-OutputFile -Path $BenchmarkHtml -Label "Benchmark HTML"

    if (-not $DryRun) {
        # The interactive matrix scrolls horizontally on screen. Fit every comparison column on paper instead of
        # printing only the viewport and its scrollbar.
        $printCss = @'
<style id="basecamp-print-fix">
@media print {
  .wrap { padding-bottom: 0 !important; }
  #info .scroll { overflow: visible !important; }
  #info .mx { table-layout: fixed; width: 100%; font-size: 7px; }
  #info .mx th, #info .mx td { min-width: 0 !important; padding: 3px 2px; font-size: 7px; line-height: 1.15; white-space: normal; overflow-wrap: anywhere; }
  #info .mx th:first-child, #info .mx td:first-child { width: 88px; }
  #info .mx .c { text-align: center; }
  #info .mx .dot { width: 8px; height: 8px; }
  #market .scroll, #fixes .scroll, #seo .scroll { overflow: visible !important; scrollbar-width: none !important; }
  #market .scroll::-webkit-scrollbar, #fixes .scroll::-webkit-scrollbar, #seo .scroll::-webkit-scrollbar { display: none !important; }
  #market table, #fixes table, #seo table { table-layout: fixed; width: 100%; }
  #market th, #market td, #fixes th, #fixes td, #seo th, #seo td { min-width: 0 !important; white-space: normal; overflow-wrap: anywhere; }
  #market table { font-size: 11px; }
  #fixes table, #seo table { font-size: 10px; }
  #market thead th, #fixes thead th, #seo thead th { font-size: 9px; }
}
</style>
'@
        $html = [System.IO.File]::ReadAllText($BenchmarkHtml)
        if ($html -notmatch 'id="basecamp-print-fix"') {
            $styleEnd = $html.IndexOf("</style>", [System.StringComparison]::OrdinalIgnoreCase)
            if ($styleEnd -lt 0) {
                throw "Benchmark HTML has no style block for the print fix."
            }
            $html = $html.Insert($styleEnd + 8, "`r`n$printCss")
            [System.IO.File]::WriteAllText($BenchmarkHtml, $html, [System.Text.UTF8Encoding]::new($false))
        }
    }

    if (-not $SkipPdf) {
        $chromeCandidates = @(
            "C:\Program Files\Google\Chrome\Application\chrome.exe",
            "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
            "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
        )
        $browser = $chromeCandidates | Where-Object { [System.IO.File]::Exists($_) } | Select-Object -First 1
        if (-not $browser) {
            throw "Chrome or Edge was not found; rerun with -SkipPdf to build HTML only."
        }
        # A pre-existing PDF must not let the output assertion pass when Chrome fails before writing a new file.
        if (-not $DryRun -and [System.IO.File]::Exists($BenchmarkPdf)) {
            Remove-Item -LiteralPath $BenchmarkPdf -Force
        }
        $htmlUri = [System.Uri]::new([System.IO.Path]::GetFullPath($BenchmarkHtml)).AbsoluteUri
        Invoke-Checked -Executable $browser -Arguments @(
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            "--print-to-pdf=$BenchmarkPdf",
            $htmlUri
        ) -Label "benchmark-pdf"
        Assert-OutputFile -Path $BenchmarkPdf -Label "Benchmark PDF" -WaitSeconds 30
    }
}

if ($Mode -in @("all", "brandbrain", "audit")) {
    Assert-InputFile -Path (Join-Path $BrainDir "brain.json") -Label "BrandBrain manifest"
    Assert-InputFile -Path (Join-Path $BrainDir "00-README.md") -Label "BrandBrain README"

    # Audit first. Never bind a new PDF from a manifest that is already inconsistent.
    Invoke-Checked -Executable $python -Arguments @($brainAudit, $BrainDir, "--strict") -Label "brandbrain-audit"

    if ($Mode -ne "audit") {
        $mindmapJson = Join-Path $BrainDir "mindmap.json"
        $mindmapSvg = Join-Path $BrainDir "BaseCamp-CamSur-Brand-Brain-mindmap.svg"
        Assert-InputFile -Path $mindmapJson -Label "BrandBrain mind map data"
        Invoke-Checked -Executable $python -Arguments @($mindmapBuilder, $mindmapJson, $mindmapSvg) -Label "brandbrain-mindmap"
        Assert-OutputFile -Path $mindmapSvg -Label "BrandBrain mind map SVG"

        if (-not $SkipPdf) {
            $brandPdf = Join-Path $BrainDir "BaseCamp-CamSur-Brand-Brain.pdf"
            Invoke-Checked -Executable $python -Arguments @(
                $brainPdfBuilder,
                $BrainDir,
                "--title", "BaseCamp CamSur Brand Brain",
                "--tagline", "Train. Transform. Thrive.",
                "--primary", "#151713",
                "--accent", "#c6f432",
                "--paper", "#f2efe8",
                "--out", $brandPdf
            ) -Label "brandbrain-pdf"
            Assert-OutputFile -Path $brandPdf -Label "BrandBrain PDF" -WaitSeconds 30
        }
    }
}

Write-Host "Soldoc regeneration completed for mode '$Mode'."
