# Lenovo Sales Runtime Verification Runbook

**Target machine:** `justinlenovo`  
**Mode:** READ-ONLY source inspection  
**Purpose:** determine which historical Agent Framework / Houston generation actually exists and whether `sales_hunter` / `sales_hunter_super` already has an executable binding.

## Non-negotiable boundary

This verification must **not**:

- move or rename files;
- rewrite configs;
- activate manifests;
- execute Sales Hunter;
- send email/SMS/DMs;
- install packages;
- change PATH;
- delete duplicates;
- decide which Houston root is canonical.

It may create a new evidence directory on the Desktop and write inspection results there. Source trees remain untouched.

## Evidence-backed roots to inspect

The Desktop inventory is checked first because its recovered master inventory explicitly says it contains copies of the listed agents/skills, including the base Hunter and Super-agent support assets.

```text
C:\Users\justi\Desktop\AGENT INVENTORY\
C:\Users\justi\Downloads\Wake\Wake\agent-framework\
C:\Users\justi\Desktop\Houston\
C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\
C:\Users\justi\Documents\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\
C:\Users\justi\OneDrive\Documents\wakecodex\
```

## Priority artifacts

```text
sales_hunter.profile.json
sales_hunter_super*
*.super.profile.json
qra_super_roster.json
activation_manifest.json
profile_upgrade_map.json
qra-super-agent-orchestrator*
qra-max-guardrails.mdc
START_HERE.md
agent_builder.py
EXECUTION_CONTRACT*
vanguard_agent_roster.py
deploy_vanguard.py
wake_operator_v2.py
wake_a2a_protocol_v1.py
HOUSTON_TEAM_MANIFEST.md
smoke_test.py
Agent_Roster.zip
```

## One-copy/paste PowerShell inventory

Run this **on the Lenovo in PowerShell** when the machine is reachable:

```powershell
$ErrorActionPreference = 'Stop'

$Stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$OutDir = Join-Path $env:USERPROFILE "Desktop\WAKE_Runtime_Verification_$Stamp"
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$Roots = @(
  'C:\Users\justi\Desktop\AGENT INVENTORY',
  'C:\Users\justi\Downloads\Wake\Wake\agent-framework',
  'C:\Users\justi\Desktop\Houston',
  'C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston',
  'C:\Users\justi\Documents\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston',
  'C:\Users\justi\OneDrive\Documents\wakecodex'
)

$PriorityPatterns = @(
  'sales_hunter.profile.json',
  'sales_hunter_super*',
  '*.super.profile.json',
  'qra_super_roster.json',
  'activation_manifest.json',
  'profile_upgrade_map.json',
  'qra-super-agent-orchestrator*',
  'qra-max-guardrails.mdc',
  'START_HERE.md',
  'agent_builder.py',
  'EXECUTION_CONTRACT*',
  'vanguard_agent_roster.py',
  'deploy_vanguard.py',
  'wake_operator_v2.py',
  'wake_a2a_protocol_v1.py',
  'HOUSTON_TEAM_MANIFEST.md',
  'smoke_test.py',
  'Agent_Roster.zip'
)

$RootStatus = foreach ($Root in $Roots) {
  [pscustomobject]@{
    Root = $Root
    Exists = Test-Path -LiteralPath $Root
    LastWriteTime = if (Test-Path -LiteralPath $Root) { (Get-Item -LiteralPath $Root).LastWriteTime } else { $null }
  }
}
$RootStatus | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $OutDir '01_root_status.csv')

$Matches = New-Object System.Collections.Generic.List[object]
foreach ($Root in $Roots) {
  if (-not (Test-Path -LiteralPath $Root)) { continue }
  foreach ($Pattern in $PriorityPatterns) {
    Get-ChildItem -LiteralPath $Root -Recurse -File -Filter $Pattern -ErrorAction SilentlyContinue | ForEach-Object {
      $Hash = $null
      try { $Hash = (Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash } catch {}
      $Matches.Add([pscustomobject]@{
        Root = $Root
        Name = $_.Name
        FullName = $_.FullName
        Length = $_.Length
        LastWriteTime = $_.LastWriteTime
        SHA256 = $Hash
      })
    }
  }
}
$Matches | Sort-Object FullName -Unique | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $OutDir '02_priority_artifacts.csv')

$SearchableExtensions = @('.json','.py','.md','.txt','.yaml','.yml','.toml')
$SalesRefs = New-Object System.Collections.Generic.List[object]
foreach ($Root in $Roots) {
  if (-not (Test-Path -LiteralPath $Root)) { continue }
  Get-ChildItem -LiteralPath $Root -Recurse -File -ErrorAction SilentlyContinue |
    Where-Object { $SearchableExtensions -contains $_.Extension.ToLowerInvariant() } |
    ForEach-Object {
      try {
        Select-String -LiteralPath $_.FullName -Pattern 'sales_hunter','sales_hunter_super','Sales Hunter','pipeline_accelerator','activation_manifest','profile_upgrade_map' -SimpleMatch -ErrorAction Stop |
          ForEach-Object {
            $SalesRefs.Add([pscustomobject]@{
              File = $_.Path
              LineNumber = $_.LineNumber
              Text = $_.Line.Trim()
            })
          }
      } catch {}
    }
}
$SalesRefs | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $OutDir '03_sales_hunter_references.csv')

$EnvLines = @()
$EnvLines += "Captured: $(Get-Date -Format o)"
$EnvLines += "ComputerName: $env:COMPUTERNAME"
$EnvLines += "UserName: $env:USERNAME"
$EnvLines += "PowerShell: $($PSVersionTable.PSVersion)"
try { $EnvLines += "Python: $(& py --version 2>&1)" } catch { $EnvLines += 'Python: py launcher not available' }
try { $EnvLines += "python.exe: $(& python --version 2>&1)" } catch { $EnvLines += 'python.exe: not available on PATH' }
try { $EnvLines += "Git: $(& git --version 2>&1)" } catch { $EnvLines += 'Git: not available on PATH' }
try { $EnvLines += "Tailscale: $(& tailscale status --self 2>&1 | Out-String)" } catch { $EnvLines += 'Tailscale CLI: unavailable or not on PATH' }
$EnvLines | Set-Content -Encoding UTF8 (Join-Path $OutDir '04_environment.txt')

$Summary = @()
$Summary += '# WAKE Runtime Lenovo Verification'
$Summary += ''
$Summary += "Captured: $(Get-Date -Format o)"
$Summary += "Evidence directory: $OutDir"
$Summary += ''
$Summary += '## Roots'
foreach ($r in $RootStatus) { $Summary += "- [$([int]$r.Exists)] $($r.Root)" }
$Summary += ''
$Summary += '## Priority artifact count'
$Summary += "- $($Matches.Count) matched files"
$Summary += ''
$Summary += '## Sales Hunter / overlay reference count'
$Summary += "- $($SalesRefs.Count) text references"
$Summary += ''
$Summary += 'No source files were intentionally modified by this inventory.'
$Summary | Set-Content -Encoding UTF8 (Join-Path $OutDir '00_SUMMARY.md')

Write-Host ''
Write-Host 'WAKE runtime verification inventory complete.' -ForegroundColor Green
Write-Host "Evidence: $OutDir" -ForegroundColor Cyan
Get-Content (Join-Path $OutDir '00_SUMMARY.md')
```

## Expected output

The evidence directory should contain:

```text
00_SUMMARY.md
01_root_status.csv
02_priority_artifacts.csv
03_sales_hunter_references.csv
04_environment.txt
```

## Decision logic after collection

### If Desktop AGENT INVENTORY contains the base and Super assets

Expected high-value set:

```text
sales_hunter.profile.json
sales_hunter_super or a matching *.super.profile.json
qra_super_roster.json
activation_manifest.json
profile_upgrade_map.json
```

Then:

1. Preserve/hash every file before doing anything else.
2. Treat `sales_hunter.profile.json` as the base/canonical candidate because the recovered master inventory explicitly describes base profiles as canonical source.
3. Treat Super profile files as non-destructive overlays until their merge/activation contract is inspected.
4. Inspect `activation_manifest.json` for the documented scenario-routing path.
5. Inspect `profile_upgrade_map.json` for exact base -> Super relationships.
6. Compare those IDs with the current dashboard normalization/ranking behavior.
7. Do not create a replacement Sales Hunter.

### If `sales_hunter.profile.json` exists in the original Agent Framework

1. Preserve/hash it first.
2. Inspect the profile schema and builder contract.
3. Determine whether `agent_builder.py render --profile sales_hunter` can create the runtime text without source edits.
4. Compare the profile's ID/directives to the Desktop inventory and current `wakecodex` inventory.
5. Do not create a replacement.

### If `sales_hunter_super` exists in the Python roster

1. Preserve/hash the roster first.
2. Inspect the exact profile object and aliases.
3. Trace `deploy_vanguard.py` from `--agent_id` to instantiated runtime.
4. Run `smoke_test.py` before any Sales Hunter mission.
5. Do not edit the roster until execution is understood.

### If multiple generations exist

Preserve all of them. Treat them as lineage candidates, not duplicates, until schema/directive/runtime comparison is complete.

### If no executable/profile assets exist

Only after all six roots and relevant archives have been checked may the recovery move from **reconnect existing implementation** to **design a minimal adapter from preserved Sales Hunter doctrine into the verified WAKE Operator/Houston runtime**.
