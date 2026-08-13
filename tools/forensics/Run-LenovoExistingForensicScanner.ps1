[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$Desktop = [Environment]::GetFolderPath([Environment+SpecialFolder]::Desktop)

if (-not $Desktop -or -not (Test-Path -LiteralPath $Desktop -PathType Container)) {
    throw "The active Windows Desktop folder could not be found."
}

$LikelyScannerFiles = @(
    (Join-Path $HOME "Downloads\forgefront_dell_forensic_scan.sh"),
    (Join-Path $HOME "Desktop\forgefront_dell_forensic_scan.sh"),
    "C:\Users\justi\Downloads\forgefront_dell_forensic_scan.sh"
) | Select-Object -Unique

$ShellScanner = $LikelyScannerFiles |
    Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } |
    Select-Object -First 1

if (-not $ShellScanner) {
    $SearchRoots = @(
        (Join-Path $HOME "Downloads"),
        (Join-Path $HOME "Documents"),
        $Desktop
    ) | Where-Object { Test-Path -LiteralPath $_ -PathType Container } |
        Select-Object -Unique

    :scannerSearch foreach ($Root in $SearchRoots) {
        foreach ($File in Get-ChildItem -LiteralPath $Root -File -Recurse -ErrorAction SilentlyContinue) {
            if ($File.Length -lt 8000 -or $File.Length -gt 100000) { continue }
            if ($File.Extension -notin @(".sh", ".txt", ".ps1", ".py", "")) { continue }
            try {
                $Probe = [IO.File]::ReadAllText($File.FullName)
                if ($Probe.Contains("MAX_TEXT_READ") -and
                    $Probe.Contains("KNOWN_TAGS") -and
                    $Probe.Contains("dell_forensic_scanner_v1.py")) {
                    $ShellScanner = $File.FullName
                    break scannerSearch
                }
            } catch {}
        }
    }
}

if (-not $ShellScanner) {
    throw "forgefront_dell_forensic_scan.sh was not found in Downloads, Documents, or Desktop."
}

$Lines = @(Get-Content -LiteralPath $ShellScanner)
$PythonStart = -1
$PythonEnd = -1

for ($i = 0; $i -lt $Lines.Count; $i++) {
    if ($PythonStart -lt 0 -and $Lines[$i] -match "^cat\s+>.*<<'PY'\s*$") {
        $PythonStart = $i + 1
        continue
    }
    if ($PythonStart -ge 0 -and $Lines[$i].Trim() -eq "PY") {
        $PythonEnd = $i - 1
        break
    }
}

if ($PythonStart -lt 0 -or $PythonEnd -lt $PythonStart) {
    throw "The embedded Python forensic scanner could not be extracted from $ShellScanner"
}

$OutputBase = if ($env:LOCALAPPDATA) {
    Join-Path $env:LOCALAPPDATA "ForgeFront\LenovoCatalogs"
} else {
    Join-Path $env:TEMP "ForgeFront\LenovoCatalogs"
}
$Output = Join-Path $OutputBase "LENOVO_DESKTOP_$Stamp"
New-Item -ItemType Directory -Force -Path $Output | Out-Null

$PythonScanner = Join-Path $Output "lenovo_forensic_scanner_v1.py"
$Database = Join-Path $Output "lenovo_desktop_catalog_$Stamp.sqlite"
$Report = Join-Path $Output "lenovo_desktop_forensic_scan_$Stamp.txt"
$Log = Join-Path $Output "lenovo_desktop_forensic_scan_$Stamp.log"

$Lines[$PythonStart..$PythonEnd] |
    Set-Content -LiteralPath $PythonScanner -Encoding UTF8

$PythonCommand = $null
$PythonPrefix = @()
if (Get-Command py -ErrorAction SilentlyContinue) {
    $PythonCommand = "py"
    $PythonPrefix = @("-3")
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    $PythonCommand = "python"
} elseif (Get-Command python3 -ErrorAction SilentlyContinue) {
    $PythonCommand = "python3"
}

if (-not $PythonCommand) {
    throw "Python 3 is required by the existing ForgeFront forensic scanner but was not found."
}

Write-Host "FORGEFRONT LENOVO DESKTOP FORENSIC SCAN"
Write-Host "Source:  $Desktop"
Write-Host "Scanner: $ShellScanner"
Write-Host "Output:  $Output"
Write-Host "Mode:    SHA-256 + content + archives + SQLite inspection"
Write-Host "Copies:  none"
Write-Host ""

& $PythonCommand @PythonPrefix $PythonScanner $Desktop $Database $Report $Log
if ($LASTEXITCODE -ne 0) {
    throw "The forensic scanner stopped with exit code $LASTEXITCODE. Read $Log"
}

$CatalogHash = (Get-FileHash -LiteralPath $Database -Algorithm SHA256).Hash
@"
machine,lenovo
source,$Desktop
scanner_source,$ShellScanner
database,$Database
database_sha256,$CatalogHash
report,$Report
log,$Log
payload_files_copied,0
original_files_moved,0
"@ | Set-Content -LiteralPath (Join-Path $Output "LENOVO_SCAN_RECEIPT.csv") -Encoding UTF8

Write-Host ""
Write-Host "COMPLETE"
Write-Host "Catalog SHA256: $CatalogHash"
Write-Host "Database:       $Database"
Write-Host "Report:         $Report"
Start-Process explorer.exe $Output
Start-Process notepad.exe $Report
