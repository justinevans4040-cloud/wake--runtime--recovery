$CatalogBase = "C:\Users\Public\Documents\ForgeFront\LenovoCatalogs"

function Find-LatestVerifiedCatalog {
    $Verified = Get-ChildItem -Path $CatalogBase -Filter "VERIFICATION.txt" -Recurse -File -ErrorAction SilentlyContinue |
        Sort-Object LastWriteTime -Descending |
        Where-Object { (Get-Content -LiteralPath $_.FullName -Raw) -match "VERIFIED COMPLETE:\s*True" } |
        Select-Object -First 1
    if ($Verified) {
        $Db = Get-ChildItem -LiteralPath $Verified.Directory.FullName -Filter "justi_profile_catalog_*.sqlite" -File |
            Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if ($Db) { return $Db.FullName }
    }
    $Fallback = Join-Path $CatalogBase "JUSTI_20260813-054848\justi_full_catalog.sqlite"
    if (Test-Path -LiteralPath $Fallback) { return $Fallback }
    throw "No verified catalog under $CatalogBase — run RUN_ONCE_LENOVO_CATALOG_AND_INDEX.cmd first."
}

$Catalog = Find-LatestVerifiedCatalog
$Planner = Join-Path $PSScriptRoot "Build-Wake-FamilyMovePlan.py"
$Destination = "C:\Users\Public\Documents\ForgeFront\DriveIndex\STAGING\JUSTI_PROFILE_SORTED"
$Output = "C:\Users\Public\Documents\ForgeFront\DriveIndex\ROOTS\JUSTI_PROFILE\FAMILY_PLAN"

New-Item -ItemType Directory -Force -Path $Output | Out-Null

py -3 $Planner `
  --catalog $Catalog `
  --destination $Destination `
  --output $Output `
  --path-class USERSPACE

Write-Host ""
Write-Host "Plan complete. Review:"
Write-Host "  $Output\family-move-plan.csv"
Write-Host "  $Output\family-summary.json"
Write-Host ""
Write-Host "No files are moved by this command."
Write-Host "Path class filter: USERSPACE"
