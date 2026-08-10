# WAKE / ForgeFront Sales Execution Chain

**Status:** Evidence baseline — machine verification pending  
**Scope:** Internal ForgeFront sales dogfooding only  
**Rule:** A definition, manifest, active flag, or success message is not runtime proof.

## Executive Finding

The sales system is not missing as an idea or product design. The pieces already exist across three layers:

1. **Sales doctrine and agent definitions** — Sales Hunter / Sales Hunter Super, Loop Captain, Comms, Metrics, Founder Opportunity Radar.
2. **Sellable Forge workflows** — Marketing and Lead Intake & Follow-Up packs with REVIEW/human-approval boundaries.
3. **Historical runtime path** — Houston Python roster + `deploy_vanguard.py` + `wake_operator_v2.py` + launchers, with the current dashboard still recognizing Houston as its strongest worker source.

The current gap is that Sales Hunter is visible to the modern dashboard as inventory, but not bound to a currently proven executable worker path.

## Evidence Classes

- `DOCUMENTED_ONLY` — role/doctrine exists; no executable binding proven.
- `CONFIG_ONLY` — manifest/profile/state exists; no execution proven.
- `ASSISTED_WORKFLOW` — current dashboard can use the profile/pack through its assisted model-chat/workflow surface.
- `EXECUTABLE_CANDIDATE` — source evidence identifies an invocation path, but target-machine execution is not yet verified.
- `TEST_BACKED` — controlled tests pass.
- `MACHINE_VERIFIED` — directly executed on Lenovo/Dell with evidence.
- `FIELD_VERIFIED` — completed a real internal commercial mission with recorded outcomes.
- `UNKNOWN` — evidence is insufficient.

## Chain

| Chain stage | Identifier / source | Intended purpose | Current evidence class | Activation / runtime evidence | Human boundary | Main unresolved dependency |
|---|---|---|---|---|---|---|
| Founder Mission Intake | Miss Vale / Loop Captain doctrine | Convert founder objective into scope, owner, sequence and next actions | `ASSISTED_WORKFLOW` | Current roster snapshot exposes Miss Vale as deployable assisted workflow; Loop Captain exists in inventory/doctrine | Founder remains mission authority | Machine-level execution outside dashboard not required for first bridge decision |
| WAKE Operator / Runtime Router | `wake_operator`; Houston docs; WAKE Operator manifest | Instantiate/configure/run agents and maintain routing/memory controls | `EXECUTABLE_CANDIDATE` | Current snapshot reports `source=houston`, `workerClass=real-worker`, deployable/active; Drive documents `wake_operator_v2.py` CrewAI engine and `deploy_vanguard.py` CLI path | REVIEW/founder approval in current manifest | Verify actual Houston files and dependencies on Lenovo |
| Marketing Cluster | `marketing_cluster` Forge pack | Audience research, positioning, messaging matrix, asset/execution plan | `ASSISTED_WORKFLOW` | Dashboard classifies Forge-pack/developed clusters as assisted; manifest currently `inactive` and REVIEW-gated | Human approval; no auto-publish/spend | Activate only through proven workflow/runtime; do not confuse manifest status with execution |
| Sales Hunter | `sales_hunter` | Qualified pipeline, personalized outreach, stage transitions, next deal | `DOCUMENTED_ONLY` | Current roster snapshot: `source=inventory`, placeholder=true, deployable=false, active=false | External sends remain founder-approved | Find same ID/alias in Houston Python roster or original `agent-framework/profiles` before creating anything |
| Sales Hunter Super | `sales_hunter_super` | Pipeline creation and high-value close motion; Day-6 road campaign | `DOCUMENTED_ONLY` | Current roster snapshot: inventory placeholder, not deployable; Work The Road explicitly calls for Sales Hunter Super | External sends remain founder-approved | Recover executable/profile source and bind to runtime |
| Lead Intake & Follow-Up | `lead_intake_followup_cluster` | Qualify leads, draft replies, schedule follow-up, maintain CRM state/QC | `ASSISTED_WORKFLOW` | Forge pack active; dashboard treats developed Forge packs as assisted workflows | Manifest requires human approval; external messages not sent without approval | Replace narrow five-poor-website mission only as mission configuration, not source rewrite |
| Comms / Approval Boundary | `cluster_core_comms`; Lead Intake QC/approval constraints | Prepare outbound, stakeholder updates, CTA and handoff while preserving approval | `DOCUMENTED_ONLY` / pack-assisted boundary | Comms role exists in inventory; Lead Intake manifest explicitly gates external sends | Founder approval required initially | Need concrete outbound adapter/logging path for field test; do not auto-send |
| Metrics / Evidence Capture | `cluster_core_metrics`; Work The Road capture template | Track lead stages, response quality, velocity, outcomes, failures and repeatable assets | `DOCUMENTED_ONLY` | Doctrine exists; no dedicated sales telemetry runtime yet proven | None beyond data/privacy policy | Use minimal evidence adapter only if no existing logger is found |
| Founder Opportunity Radar | `founder_opportunity_radar` | Extract scale opportunities from execution and feed next sprint | `DOCUMENTED_ONLY` | Current snapshot exposes inventory placeholder, deployable=false, active=false | Founder decides scale actions | Find executable/profile source or keep as reviewed analytical step for first field test |

## Source Evidence

### Current `wakecodex`

Pinned evidence ref: `97b107389fca1f0f9886aa66e76774c41d18991e`.

- `docs/agent_inventory.md` explicitly describes Sales Hunter as pipeline/outreach and recommends a Revenue stack containing Sales Hunter, Lead Intake, Marketing, and Content Creator.
- `docs/antigravity/vanguard_agent_roster.snapshot.json` reports WAKE Operator as Houston-backed real worker while Sales Hunter, Sales Hunter Super, and Founder Opportunity Radar appear as non-deployable inventory placeholders.
- `apps/wake-dashboard/service/server.mjs` defaults Houston to `C:/Users/justi/Documents/WAKE_HQ/02_SYSTEMS/HOUSTON/Houston`, loads Houston JSON profiles, loads Forge packs, merges worker sources, and gives Houston/lease-registry entries the strongest `real-worker` classification.
- `src/wake_automation/commands/main.py` exposes `forge-init`, `forge-validate`, and `forge-list`; no general Forge agent/pack run command was found in inspected source.
- `deploy_directives.py` changes manifest state/objectives/directives and prints deployment language; it does not instantiate agents.
- `scripts/antigravity/generate_wired_launchers.py` generates BAT launchers that call `deploy_vanguard.py --agent_id ... --task ...`.

### Google Drive / historical runtime evidence

`.py we need to learn` records:

```text
C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\vanguard_agent_roster.py
C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\deploy_vanguard.py
C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\WAKE_OPERATOR\wake_operator_v2.py
C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\smoke_test.py
C:\Users\justi\Desktop\WAKE_Launchers\
```

The document says the Python roster contains 85 profiles, `deploy_vanguard.py` parses `--agent_id` and `--task`, and `wake_operator_v2.py` is the CrewAI base engine with SEP-1686 memory and three-tier gear shifting.

`Copy of QRA_BARRACKS_UPGRADED.md` defines Sales Hunter with:

- Role: Pipeline & Outreach Execution.
- Prime directive: create qualified pipeline and close the next highest-value deal.
- Short personalized outbound with one CTA.
- Scheduled follow-up until resolved.
- Explicit lead-stage tracking and fast disqualification.
- Handshake: `Sales Hunter online. Give offer, target segment, and close date.`
- Historical deployment note: `agent_builder.py` CLI or direct system-prompt use.

`work-the-road-playbook.md` explicitly instructs Day 6 to launch a targeted road campaign using Sales Hunter Super and track response quality and lead-stage velocity.

## Derived Smallest Missing Bridge

**The smallest missing bridge is: bind the existing Sales Hunter / Sales Hunter Super definition to the existing Houston / WAKE Operator execution path, because current evidence shows the sales agents exist as doctrine/inventory but the modern dashboard exposes them as non-deployable placeholders while the historical Houston path already provides an agent-ID/task invocation model.**

This is a recovery/integration problem until evidence proves otherwise. It is **not** authorization to write a new Sales Hunter.

## First Runtime Target After Machine Verification

The first controlled chain should be:

```text
Founder mission
  -> WAKE Operator / Houston router
  -> Marketing assisted workflow
  -> Sales Hunter or Sales Hunter Super
  -> Lead Intake & Follow-Up assisted workflow
  -> QC / founder approval
  -> approved outbound action
  -> stage + response evidence
  -> Founder Opportunity Radar review
```

For the first run, external sending stays manual/reviewed. Success means the internal chain produces a qualified prospect set, personalized outreach drafts, stage records, handoff evidence, and a clear founder approval packet before anything is sent.
