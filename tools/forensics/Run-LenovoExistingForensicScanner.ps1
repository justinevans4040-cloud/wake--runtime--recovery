[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$Target = "C:\Users\justi"
$BuriedTreasure = Join-Path $Target ".cursor\projects\c-Users-justi-Desktop-Crave-It-Create-It-crave-it-create-it\mcps\plugin-azure-azure\tools\postgres.json"

if (-not (Test-Path -LiteralPath $Target -PathType Container)) {
    throw "Exact target folder was not found: $Target"
}

$LikelyScannerFiles = @(
    (Join-Path $PSScriptRoot "forgefront_dell_forensic_scan.sh"),
    "C:\Users\Public\Documents\ForgeFront\forensics\forgefront_dell_forensic_scan.sh",
    (Join-Path $HOME "WORKSPACE\Active_Projects\_repo_template_rollout\wake--runtime--recovery\tools\forensics\forgefront_dell_forensic_scan.sh"),
    (Join-Path $HOME "Downloads\forgefront_dell_forensic_scan.sh"),
    (Join-Path $HOME "Desktop\forgefront_dell_forensic_scan.sh")
) | Select-Object -Unique

$ShellScanner = $LikelyScannerFiles |
    Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } |
    Select-Object -First 1

if (-not $ShellScanner) {
    $SearchRoots = @(
        (Join-Path $HOME "Downloads"),
        (Join-Path $HOME "Documents"),
        (Join-Path $HOME ".cursor")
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
    throw @"
forgefront_dell_forensic_scan.sh was not found.

CANONICAL LOCATIONS (check in order):
  1. Same folder as this script (repo): tools/forensics/
  2. C:\Users\Public\Documents\ForgeFront\forensics\
  3. wake--runtime--recovery clone under WORKSPACE

GitHub: https://github.com/justinevans4040-cloud/wake--runtime--recovery
"@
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

$PublicDocuments = if ($env:PUBLIC) { Join-Path $env:PUBLIC "Documents" } else { "C:\Users\Public\Documents" }
$OutputBase = Join-Path $PublicDocuments "ForgeFront\LenovoCatalogs"
$Output = Join-Path $OutputBase "JUSTI_PROFILE_EXHAUSTIVE_$Stamp"
New-Item -ItemType Directory -Force -Path $Output | Out-Null

$PythonScanner = Join-Path $Output "lenovo_forensic_scanner_v1.py"
$Database = Join-Path $Output "justi_profile_catalog_$Stamp.sqlite"
$Report = Join-Path $Output "justi_profile_forensic_scan_$Stamp.txt"
$Log = Join-Path $Output "justi_profile_forensic_scan_$Stamp.log"
$Manifest = Join-Path $Output "EVERY_FILE_SHA256.csv"
$ExtensionSummary = Join-Path $Output "EXTENSION_COUNTS.csv"
$Verification = Join-Path $Output "VERIFICATION.txt"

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

Write-Host "FORGEFRONT JUSTI PROFILE EXHAUSTIVE SCAN"
Write-Host "Target:  $Target"
Write-Host "Scanner: $ShellScanner"
Write-Host "Output:  $Output"
Write-Host "Mode:    every-file SHA-256 + content + archives + SQLite inspection"
Write-Host "Copies:  none"
Write-Host ""

$FileRows = [System.Collections.Generic.List[object]]::new()
$HashFailures = [System.Collections.Generic.List[object]]::new()
$EnumerationErrors = @()
foreach ($File in Get-ChildItem -LiteralPath $Target -Force -File -Recurse -ErrorAction SilentlyContinue -ErrorVariable +EnumerationErrors) {
    $RelativePath = $File.FullName.Substring($Target.Length).TrimStart('\')
    try {
        $Hash = (Get-FileHash -LiteralPath $File.FullName -Algorithm SHA256 -ErrorAction Stop).Hash
        $Row = [pscustomobject]@{
            RelativePath = $RelativePath
            FullPath = $File.FullName
            Extension = $File.Extension.ToLowerInvariant()
            SizeBytes = $File.Length
            Modified = $File.LastWriteTime.ToString("o")
            SHA256 = $Hash
            ReadStatus = "FULL_FILE_READ"
        }
    } catch {
        $Row = [pscustomobject]@{
            RelativePath = $RelativePath
            FullPath = $File.FullName
            Extension = $File.Extension.ToLowerInvariant()
            SizeBytes = $File.Length
            Modified = $File.LastWriteTime.ToString("o")
            SHA256 = $null
            ReadStatus = "READ_ERROR: $($_.Exception.Message)"
        }
        $HashFailures.Add($Row)
    }
    $FileRows.Add($Row)
    Write-Host "READ [$($FileRows.Count)] $RelativePath"
}

$FileRows | Export-Csv -NoTypeInformation -Encoding UTF8 $Manifest
$FileRows | Group-Object Extension | Sort-Object Count -Descending |
    ForEach-Object { [pscustomobject]@{ Extension=$_.Name; FileCount=$_.Count } } |
    Export-Csv -NoTypeInformation -Encoding UTF8 $ExtensionSummary

if ($FileRows.Count -eq 0) {
    throw "No files were found under exact target: $Target"
}
$EnumerationErrors | ForEach-Object { $_.Exception.Message } |
    Set-Content -LiteralPath (Join-Path $Output "ENUMERATION_ERRORS.txt") -Encoding UTF8

$TreasureRecord = if (Test-Path -LiteralPath $BuriedTreasure -PathType Leaf) {
    $Item = Get-Item -LiteralPath $BuriedTreasure -Force
    [pscustomobject]@{
        FullPath = $Item.FullName
        SizeBytes = $Item.Length
        Modified = $Item.LastWriteTime.ToString("o")
        SHA256 = (Get-FileHash -LiteralPath $Item.FullName -Algorithm SHA256).Hash
        CatalogSource = $Target
        Status = "FOUND_AND_FULLY_HASHED"
    }
} else {
    [pscustomobject]@{
        FullPath = $BuriedTreasure
        SizeBytes = $null
        Modified = $null
        SHA256 = $null
        CatalogSource = $Target
        Status = "NOT_FOUND_AT_REPORTED_PATH"
    }
}
$TreasureRecord | Export-Csv -NoTypeInformation -Encoding UTF8 `
    (Join-Path $Output "BURIED_TREASURE_POSTGRES_TARGET.csv")

Write-Host "CONTENT SCANNING: $Target"
& $PythonCommand @PythonPrefix $PythonScanner $Target $Database $Report $Log
if ($LASTEXITCODE -ne 0) {
    throw "The forensic scanner stopped with exit code $LASTEXITCODE. Read $Log"
}

$VerifyScript = Join-Path $Output "verify_catalog.py"
@'
import sqlite3, sys
db = sys.argv[1]
con = sqlite3.connect(db)
count = con.execute("SELECT COUNT(*) FROM files").fetchone()[0]
missing_hashes = con.execute("SELECT COUNT(*) FROM files WHERE sha256 IS NULL OR length(sha256) != 64").fetchone()[0]
con.close()
print(f"{count},{missing_hashes}")
'@ | Set-Content -LiteralPath $VerifyScript -Encoding UTF8

$CatalogCheck = (& $PythonCommand @PythonPrefix $VerifyScript $Database).Trim().Split(',')
$CatalogCount = [int]$CatalogCheck[0]
$MissingCatalogHashes = [int]$CatalogCheck[1]
$ScannerErrors = @(Select-String -LiteralPath $Log -Pattern " ERROR " -SimpleMatch).Count
$Verified = ($CatalogCount -eq $FileRows.Count -and $MissingCatalogHashes -eq 0 -and $ScannerErrors -eq 0 -and $HashFailures.Count -eq 0 -and $EnumerationErrors.Count -eq 0)

@"
Target: $Target
Manifest files enumerated: $($FileRows.Count)
Manifest files fully read: $($FileRows.Count - $HashFailures.Count)
Full-file hash failures: $($HashFailures.Count)
Directory enumeration errors: $($EnumerationErrors.Count)
Catalog rows: $CatalogCount
Catalog rows missing SHA256: $MissingCatalogHashes
Scanner errors: $ScannerErrors
Payload files copied: 0
Original files moved: 0
VERIFIED COMPLETE: $Verified
"@ | Set-Content -LiteralPath $Verification -Encoding UTF8

if (-not $Verified) {
    throw "Verification failed. Nothing is being called complete. Read $Verification and $Log"
}

Write-Host ""
Write-Host "VERIFIED COMPLETE: $($FileRows.Count) OF $($FileRows.Count) FILES"
Write-Host "Catalog:         $Database"
Write-Host "Catalog SHA256:  $((Get-FileHash -LiteralPath $Database -Algorithm SHA256).Hash)"
Write-Host "Report:          $Report"
Write-Host "Manifest:        $Manifest"
Write-Host "Buried treasure: $($TreasureRecord.Status)"
Write-Host "Target:          $BuriedTreasure"
Start-Process explorer.exe $Output
