# Sales Runtime Verification Matrix

**Baseline date:** 2026-08-10  
**Rule:** `PASS` means the named check is supported by evidence. It does not imply the component is production-ready. `MACHINE_VERIFIED` and `FIELD_VERIFIED` require direct execution evidence.

| Component | Definition found | Source preserved | Syntax / format parsed | Entrypoint found | Dependencies identified | Invokable without source edit | Observable output | Evidence / logs | Approval boundary | Machine verified | Field verified |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Founder Mission Intake / Miss Vale | PASS | BLOCKED | PASS | PASS — dashboard assisted chat | PARTIAL | PASS in dashboard surface | PASS — model response | PARTIAL — dashboard/state | PASS | NOT TESTED | NOT TESTED |
| WAKE Operator / Houston | PASS | PARTIAL — manifest + path inventory preserved; engine source pending | PASS for preserved config/docs | PASS — historical `deploy_vanguard.py` + `wake_operator_v2.py` path documented | PARTIAL — CrewAI/SEP-1686 documented; machine env pending | BLOCKED pending source + Lenovo path check | BLOCKED | PARTIAL — snapshot claims real worker | PASS — REVIEW manifest | NOT TESTED | NOT TESTED |
| Marketing Cluster | PASS | PASS — manifest | PASS | PASS — dashboard assisted workflow surface | PARTIAL | PASS as assisted dashboard profile; no autonomous runner proven | PASS at assisted-output level | PARTIAL | PASS — REVIEW + no auto-publish/spend | NOT TESTED | NOT TESTED |
| Sales Hunter | PASS | PASS — doctrine preserved; current inventory source full copy pending | PASS | FAIL in current dashboard — inventory placeholder | UNKNOWN until Houston/original profile recovery | FAIL in current dashboard | NOT TESTED | NOT TESTED | PASS by current field-test policy | NOT TESTED | NOT TESTED |
| Sales Hunter Super | PASS | PASS — Work The Road doctrine preserved; current inventory source full copy pending | PASS | FAIL in current dashboard — inventory placeholder | UNKNOWN until Houston/original profile recovery | FAIL in current dashboard | NOT TESTED | NOT TESTED | PASS by current field-test policy | NOT TESTED | NOT TESTED |
| Lead Intake & Follow-Up | PASS | PASS — manifest | PASS | PASS — dashboard assisted workflow surface | PARTIAL | PASS as assisted dashboard profile | PASS at assisted-output level | PARTIAL | PASS — explicit human approval | NOT TESTED | NOT TESTED |
| Comms / QC boundary | PASS | PARTIAL | PASS | PARTIAL | UNKNOWN | BLOCKED for real outbound adapter; drafts can remain manual | PARTIAL | PARTIAL | PASS | NOT TESTED | NOT TESTED |
| Metrics / Sales Evidence | PASS | PARTIAL | PASS | UNKNOWN | UNKNOWN | NOT TESTED | NOT TESTED | FAIL — dedicated sales telemetry path not yet proven | N/A | NOT TESTED | NOT TESTED |
| Founder Opportunity Radar | PASS | PARTIAL | PASS | FAIL in current dashboard — inventory placeholder | UNKNOWN | FAIL in current dashboard | NOT TESTED | NOT TESTED | Founder decision boundary | NOT TESTED | NOT TESTED |

## Evidence Notes

### `deploy_directives.py`

**Classification:** `CONFIG_ONLY` — PASS.

Observed behavior:

1. Opens pack `manifest.json` files.
2. Changes `status`, `core.objective`, and/or `operational_layer.prime_directive`.
3. Writes JSON back to disk.
4. Prints a success message saying clusters were deployed.

No runtime import, subprocess invocation, agent creation, queue execution, model call, CrewAI call, or Houston invocation exists in the file. Therefore its success message is not execution evidence.

### Forge CLI

**General agent/pack execution command:** FAIL / not found in inspected `src/wake_automation/commands/main.py`.

Forge-specific commands observed:

```text
forge-init
forge-validate
forge-list
```

The Forge documentation separately describes Runtime as the layer where approved packs execute through scripts, queues, and future orchestration.

### Dashboard worker model

Source inspection shows:

- `source=houston` or `source=lease_registry` -> `real-worker`.
- Forge pack / developed cluster / operator-workflow patterns -> `assisted-workflow`.
- fallback -> `placeholder`.

The dashboard loads Houston JSON profiles and Forge manifests into a merged deployed-agent view, then its chat surface uses the selected agent profile/doctrine with the configured model provider. That is useful execution assistance, but it does not prove independent multi-agent handoff execution.

### Current roster snapshot

Observed state:

- `wake_operator`: source Houston, `real-worker`, deployable=true, active=true.
- `sales_hunter`: source inventory, placeholder=true, deployable=false, active=false.
- `sales_hunter_super`: source inventory, placeholder=true, deployable=false, active=false.
- `founder_opportunity_radar`: source inventory, placeholder=true, deployable=false, active=false.

These are snapshot claims, not machine-verification receipts.

### Historical Houston path

Drive evidence documents:

```text
vanguard_agent_roster.py      -> 85 Python agent profiles
deploy_vanguard.py            -> parses --agent_id and --task
WAKE_OPERATOR/wake_operator_v2.py -> CrewAI base engine, Positronic checks, SEP-1686 memory, gear shifting
smoke_test.py                 -> path/import validation
WAKE_Launchers/               -> 14 BAT launchers
```

Current dashboard uses a different default Houston root. Machine check is required before either location is treated as canonical.

## Smallest Missing Bridge

**The smallest missing bridge is: an evidence-backed binding from `sales_hunter` / `sales_hunter_super` into the existing Houston/WAKE Operator invocation path, plus a minimal sales-run evidence record, because the definitions and sales workflows already exist while the current dashboard treats the Hunter agents as non-deployable inventory placeholders.**

## Stop Condition Before Coding

Do **not** implement the bridge until one of these is true:

1. The Lenovo confirms the historical Houston runtime and Sales Hunter profile/alias exist; or
2. A complete recovered Houston/source artifact proves the required profile and invocation contract without machine access.

If either exists, adapt/reconnect it. Only if both recovery paths fail should a new Sales Hunter runtime adapter be designed.
