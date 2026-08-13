[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$Desktop = [Environment]::GetFolderPath([Environment+SpecialFolder]::Desktop)
$BuriedTreasure = Join-Path $HOME ".cursor\projects\c-Users-justi-Desktop-Crave-It-Create-It-crave-it-create-it\mcps\plugin-azure-azure\tools\postgres.json"
$CursorAzureTools = Split-Path -Parent $BuriedTreasure

if (-not $Desktop -or -not (Test-Path -LiteralPath $Desktop -PathType Container)) {
    throw "The active Windows Desktop folder could not be found."
}

$Targets = @(
    [pscustomobject]@{ Name = "desktop"; Path = $Desktop }
)
if (Test-Path -LiteralPath $CursorAzureTools -PathType Container) {
    $Targets += [pscustomobject]@{ Name = "cursor_azure_tools"; Path = $CursorAzureTools }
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
$Output = Join-Path $OutputBase "LENOVO_CATALOG_$Stamp"
New-Item -ItemType Directory -Force -Path $Output | Out-Null

$PythonScanner = Join-Path $Output "lenovo_forensic_scanner_v1.py"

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

Write-Host "FORGEFRONT LENOVO FORENSIC SCAN"
Write-Host "Sources:"
foreach ($Target in $Targets) { Write-Host "  $($Target.Path)" }
Write-Host "Scanner: $ShellScanner"
Write-Host "Output:  $Output"
Write-Host "Mode:    SHA-256 + content + archives + SQLite inspection"
Write-Host "Copies:  none"
Write-Host ""

$TreasureRecord = if (Test-Path -LiteralPath $BuriedTreasure -PathType Leaf) {
    $Item = Get-Item -LiteralPath $BuriedTreasure -Force
    [pscustomobject]@{
        FullPath = $Item.FullName
        SizeBytes = $Item.Length
        Modified = $Item.LastWriteTime.ToString("o")
        SHA256 = (Get-FileHash -LiteralPath $Item.FullName -Algorithm SHA256).Hash
        CatalogSource = $CursorAzureTools
        Status = "FOUND_AND_CATALOGED"
    }
} else {
    [pscustomobject]@{
        FullPath = $BuriedTreasure
        SizeBytes = $null
        Modified = $null
        SHA256 = $null
        CatalogSource = $CursorAzureTools
        Status = "NOT_FOUND_AT_REPORTED_PATH"
    }
}
$TreasureRecord | Export-Csv -NoTypeInformation -Encoding UTF8 `
    (Join-Path $Output "BURIED_TREASURE_POSTGRES_TARGET.csv")

$RunRows = foreach ($Target in $Targets) {
    $Database = Join-Path $Output "lenovo_$($Target.Name)_catalog_$Stamp.sqlite"
    $Report = Join-Path $Output "lenovo_$($Target.Name)_forensic_scan_$Stamp.txt"
    $Log = Join-Path $Output "lenovo_$($Target.Name)_forensic_scan_$Stamp.log"

    Write-Host "SCANNING: $($Target.Path)"
    & $PythonCommand @PythonPrefix $PythonScanner $Target.Path $Database $Report $Log
    if ($LASTEXITCODE -ne 0) {
        throw "The forensic scanner stopped with exit code $LASTEXITCODE. Read $Log"
    }

    [pscustomobject]@{
        Machine = "lenovo"
        Source = $Target.Path
        Database = $Database
        DatabaseSHA256 = (Get-FileHash -LiteralPath $Database -Algorithm SHA256).Hash
        Report = $Report
        Log = $Log
        PayloadFilesCopied = 0
        OriginalFilesMoved = 0
    }
}
$RunRows | Export-Csv -NoTypeInformation -Encoding UTF8 `
    (Join-Path $Output "LENOVO_SCAN_RECEIPT.csv")

Write-Host ""
Write-Host "COMPLETE"
foreach ($Run in $RunRows) {
    Write-Host "Catalog: $($Run.Database)"
    Write-Host "SHA256:  $($Run.DatabaseSHA256)"
    Write-Host "Report:  $($Run.Report)"
}
Write-Host "Buried treasure: $($TreasureRecord.Status)"
Write-Host "Target:          $BuriedTreasure"
Start-Process explorer.exe $Output
