$Catalog = "C:\Users\Public\Documents\ForgeFront\LenovoCatalogs\JUSTI_20260813-054848\justi_full_catalog.sqlite"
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
