# ForgeFront Sales Engine — IP Recovery Record

**Status:** RECOVERED IP / PARTIAL SOURCE RECOVERY / RUNTIME NOT YET VERIFIED  
**Repository role:** preservation-first recovery workspace  
**Do not treat this record as proof of production readiness.**

## Why this belongs in IP recovery

The current objective is to determine what ForgeFront has actually built, preserve the evidence, establish lineage, and separate real implementation from documentation, assisted workflows, placeholders, and unrecovered machine-local source.

The sales system is therefore being treated as **recovered intellectual property first** and as a deployable product/runtime only after execution is proven.

## Recovered / preserved sales-engine IP

### Sales Hunter

Evidence preserved in this repository establishes the existence of the original base asset:

- `sales_hunter.profile.json`
- Sales Hunter doctrine / operating definition
- ICP / prospect-fit workflow
- offer-to-result mapping
- objection handling
- follow-up cadence
- qualification threshold
- explicit stage tracking
- existing drill: 20 fit leads + 3-message sequence + disqualification rules

Current classification: **definition found; source lineage evidenced; executable binding not yet verified.**

### Sales Hunter Super

Recovered inventory evidence explicitly names:

- `sales_hunter_super`
- Super-tier productization model
- non-destructive overlay relationship to base profiles

Supporting Super machinery named by recovered inventory:

- `qra_super_roster.json`
- `activation_manifest.json`
- `profile_upgrade_map.json`
- `upgraded-profiles/*.super.profile.json`

Current classification: **productized overlay exists in evidence; original local implementation still needs machine recovery / verification.**

### Marketing Cluster

Preserved as an existing Forge workflow / product definition for:

- audience research
- offer positioning
- messaging / CTA
- campaign briefs
- messaging matrices
- execution queues
- QC / unsupported-claim controls

Current classification: **preserved assisted-workflow definition; autonomous multi-agent execution not proven.**

### Lead Intake & Follow-Up

Preserved existing workflow for:

- intake
- qualification
- reply drafting
- follow-up scheduling
- CRM hygiene
- QC
- explicit handoffs

Current classification: **preserved assisted-workflow definition; autonomous runtime not proven.**

### Founder Opportunity Radar

Definition / doctrine is present in recovered inventory and field-test design.

Current classification: **IP definition found; current dashboard snapshot treats it as non-deployable inventory; executable implementation not yet verified.**

### WAKE Operator / Houston orchestration layer

Historical runtime evidence identifies:

- `vanguard_agent_roster.py`
- `deploy_vanguard.py`
- `WAKE_OPERATOR/wake_operator_v2.py`
- `smoke_test.py`
- `WAKE_Launchers/`

Historical documentation describes CrewAI execution, SEP-1686 memory, gear shifting, agent routing, and launcher infrastructure.

Current classification: **runtime lineage strongly evidenced; machine-local source and canonical path still need live verification.**

## Preserved product / commercial logic

The recovery repository also preserves evidence for the existing sales use case and dogfood path:

- Forge Starter offer architecture
- Solo Founder Operator loadout
- Sales Hunter / Sales Hunter Super placement in that loadout
- Marketing handoff
- Lead Intake handoff
- Comms / QC approval boundary
- Metrics / funnel evidence
- Work The Road campaign behavior
- Founder Opportunity Radar closeout

This is important IP because it shows the system was designed as more than a single agent: it includes **offer, targeting, orchestration, handoffs, approval controls, evidence capture, and sales metrics.**

## Current execution truth

The current verified state is deliberately conservative:

| Component | IP / Definition | Source Preserved | Current Invocation | Machine Verified | Field Verified |
|---|---|---|---|---|---|
| Sales Hunter | YES | PARTIAL / lineage strong | NO — placeholder in current dashboard | NO | NO |
| Sales Hunter Super | YES | PARTIAL / overlay lineage strong | NO — placeholder in current dashboard | NO | NO |
| Marketing Cluster | YES | YES | Assisted workflow | NO | NO |
| Lead Intake & Follow-Up | YES | YES | Assisted workflow | NO | NO |
| WAKE Operator / Houston | YES | PARTIAL | Historical entrypoints documented | NO | NO |
| Founder Opportunity Radar | YES | PARTIAL | NO — placeholder in current dashboard | NO | NO |

## Smallest missing bridge

The primary unresolved connection is:

`Sales Hunter / Sales Hunter Super -> verified existing Houston / WAKE Operator invocation path`

Recovery evidence currently favors **recover / reconnect** over rebuilding.

## Required next recovery step

When the Lenovo is available, perform read-only verification for:

1. original `sales_hunter.profile.json`;
2. `sales_hunter_super` / Super overlay files;
3. `qra_super_roster.json`;
4. `activation_manifest.json`;
5. `profile_upgrade_map.json`;
6. `upgraded-profiles/*.super.profile.json`;
7. historical Houston runtime files and actual path;
8. hashes / source locations / importability / smoke-test results.

No source should be modified during this recovery pass.

## First field test after runtime verification

Existing test design is preserved in `docs/testing/field-test-plan.md`.

It uses existing ForgeFront assets only:

`Forge Starter -> Marketing -> Sales Hunter Super -> Lead Intake -> Comms/QC -> Founder approval -> Metrics -> Founder Opportunity Radar`

Initial controlled live slice remains founder-approved and capped at five first-touch prospects after a 20-lead evidence-backed qualification packet is reviewed.

## Preservation rule

- Preserve original names.
- Preserve original paths and provenance.
- Do not silently rename recovered IP.
- Do not call an inventory entry executable until execution evidence exists.
- Do not replace missing original code until recovery paths are exhausted.
- Repaired or integrated versions must remain separate from recovered originals.
- Do not commit credentials, tokens, secrets, or private customer data.

## Current conclusion

The evidence supports classifying the **ForgeFront Sales Engine** as a real body of recovered IP composed of multiple pre-existing assets, doctrines, workflows, handoffs, productization layers, and orchestration references.

What remains unresolved is not whether the sales system was conceived or specified. The unresolved question is **which exact recovered implementation is canonical and how much of the original autonomous execution path still exists intact on the machines.**
