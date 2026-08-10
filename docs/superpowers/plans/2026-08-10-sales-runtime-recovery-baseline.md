# Sales Runtime Recovery Baseline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a provenance-backed, evidence-based baseline of the existing WAKE / ForgeFront sales execution chain so the exact missing runtime bridge can be identified before any new sales engine code is written.

**Architecture:** Preserve recovered originals under `recovered/`, record source and status metadata under `provenance/`, and summarize execution state under `docs/architecture/` and `docs/testing/`. Existing WAKE Forge packs, Houston runtime references, dashboard behavior, and Sales Hunter definitions remain separate evidence sources until their lineage and executable connections are proven.

**Tech Stack:** GitHub repository evidence, Google Drive source documents/files, Markdown, YAML, JSON, Python/JavaScript static inspection, later Lenovo/Dell machine verification.

## Global Constraints

- Recovered originals are immutable evidence.
- Every recovered artifact gets provenance.
- No IP renaming by inference.
- Repairs are separate artifacts.
- No fake deployment claims.
- Execution status must be evidence-based.
- Founder approval remains the external-action boundary.
- Secrets never enter the repository.
- Source systems remain untouched during recovery.
- Searchability is a first-class requirement.
- This plan is limited to the WAKE runtime and sales-agent execution chain; it does not replace the separate global IP/hard-drive sweep.

---

## File Structure For This Plan

- Create: `provenance/sources.yaml` — source systems and stable source identifiers.
- Create: `provenance/artifacts.yaml` — one record per recovered or inspected artifact.
- Create: `docs/recovery/source-map.md` — human-readable source/path map.
- Create: `docs/recovery/recovery-log.md` — chronological recovery record.
- Create: `docs/recovery/unresolved-items.md` — unresolved conflicts, missing files, and machine-only checks.
- Create: `docs/architecture/sales-chain.md` — evidence-backed sales execution chain.
- Create: `docs/testing/verification-matrix.md` — component-by-component execution status.
- Create: `evidence/inventory/wakecodex-sales-runtime-index.json` — structured index of current GitHub artifacts used by the sales chain.
- Create recovered copies under `recovered/github/wakecodex/` and `recovered/google-drive/` using original filenames and source-relative paths where possible.

---

### Task 1: Establish Source and Artifact Provenance Registries

**Files:**
- Create: `provenance/sources.yaml`
- Create: `provenance/artifacts.yaml`
- Create: `docs/recovery/source-map.md`
- Create: `docs/recovery/recovery-log.md`

**Interfaces:**
- Consumes: repository design rules in `docs/superpowers/specs/2026-08-09-wake-runtime-recovery-design.md`.
- Produces: stable source IDs and artifact IDs used by every later task.

- [ ] **Step 1: Create `provenance/sources.yaml` with the known source systems**

Use these source IDs exactly:

```yaml
sources:
  - source_id: github-wakecodex
    source_type: github
    location: justinevans4040-cloud/wakecodex
    observed_ref: 97b107389fca1f0f9886aa66e76774c41d18991e
    role: current WAKE Forge, dashboard, manifests, roster snapshots, CLI, and deployment-state evidence

  - source_id: drive-master-agents-registry
    source_type: google_drive
    location: 1GLy-yOHtRGu50F-6-QKB3A69AQsvXKRM_lYbq1FjUi0
    title: Master Agents Registry
    role: canonical-looking agent/cluster inventory evidence including Sales Hunter

  - source_id: drive-python-learning-index
    source_type: google_drive
    location: 1urcSM5o6CeSuJ42VAjNye8e0ba3zBBLh4l6D1wG3zOY
    title: .py we need to learn
    role: historical Houston runtime path and Python entry-point inventory

  - source_id: drive-work-road-playbook
    source_type: google_drive
    location: 1wsv4KPeUBbnwEFpEQU6r7wd64JD2kz91
    title: work-the-road-playbook.md
    role: existing operating cadence and Sales Hunter field-use instructions

  - source_id: drive-qra-barracks
    source_type: google_drive
    location: 1W_BnMhRPAEiLl9quF7-ojSSXVP9iP_CE6k8jVG0h8Ms
    title: Copy of QRA_BARRACKS_UPGRADED.md
    role: standalone operations and Sales Hunter doctrine evidence

  - source_id: lenovo-live
    source_type: lenovo
    location: justinlenovo
    role: later machine verification of Houston paths, launchers, dashboard roots, and runtime execution

  - source_id: dell-live
    source_type: dell
    location: ichabodcrane
    role: later server-side verification and runtime support checks
```

- [ ] **Step 2: Create `provenance/artifacts.yaml` with an empty schema-valid artifact list and field contract**

```yaml
artifact_schema:
  required_fields:
    - artifact_id
    - name
    - source_id
    - source_location
    - recovery_status
  allowed_statuses:
    - DISCOVERED
    - RECOVERED
    - PARSED
    - DOCUMENTED_ONLY
    - CONFIG_ONLY
    - EXECUTABLE_CANDIDATE
    - TEST_BACKED
    - MACHINE_VERIFIED
    - FIELD_VERIFIED
    - BROKEN
    - SUPERSEDED
    - UNKNOWN
artifacts: []
```

- [ ] **Step 3: Create `docs/recovery/source-map.md`**

Record each source ID, human-readable name, exact known path/ID, why it matters to the sales chain, and whether content has been recovered yet.

- [ ] **Step 4: Create `docs/recovery/recovery-log.md`**

Start the log with the repository initialization commit and this plan commit, then add one dated entry per recovery batch. Each entry must name the artifacts recovered and any status changes.

- [ ] **Step 5: Verify registry consistency**

Confirm every `source_id` referenced in `provenance/artifacts.yaml` exists in `provenance/sources.yaml`; initial result must be zero unresolved references.

- [ ] **Step 6: Commit**

```bash
git add provenance/sources.yaml provenance/artifacts.yaml docs/recovery/source-map.md docs/recovery/recovery-log.md
git commit -m "docs: establish recovery provenance registries"
```

---

### Task 2: Recover the Current GitHub Sales/Runtime Evidence Set

**Files:**
- Create recovered copies under: `recovered/github/wakecodex/`
- Create: `evidence/inventory/wakecodex-sales-runtime-index.json`
- Modify: `provenance/artifacts.yaml`
- Modify: `docs/recovery/recovery-log.md`

**Interfaces:**
- Consumes: `github-wakecodex` source ID from Task 1.
- Produces: immutable source copies and an indexed map of the current GitHub-side sales/runtime chain.

- [ ] **Step 1: Recover these current-source files exactly from `justinevans4040-cloud/wakecodex`**

Preserve each file under the same relative path beneath `recovered/github/wakecodex/`:

```text
docs/agent_inventory.md
docs/antigravity/agent_roster_overview.md
docs/antigravity/vanguard_agent_roster.snapshot.json
docs/WAKE_FORGE.md
deploy_directives.py
apps/wake-dashboard/service/server.mjs
src/wake_automation/commands/main.py
tests/test_forge_service.py
agent_packs/wake_operator_runtime/manifest.json
agent_packs/lead_intake_followup_cluster/manifest.json
agent_packs/marketing_cluster/manifest.json
scripts/antigravity/generate_wired_launchers.py
```

If one named path does not exist at the observed commit, record it as `DISCOVERED` with `source_location` set to the attempted path and add the exact failure to `docs/recovery/unresolved-items.md`; do not substitute a similarly named file silently.

- [ ] **Step 2: Create one artifact record per recovered GitHub file**

Use IDs prefixed `gh-wakecodex-`, for example:

```yaml
- artifact_id: gh-wakecodex-deploy-directives
  name: deploy_directives.py
  source_id: github-wakecodex
  source_location: deploy_directives.py
  recovery_status: RECOVERED
  notes: source preserved unchanged
```

- [ ] **Step 3: Build `evidence/inventory/wakecodex-sales-runtime-index.json`**

Use this top-level structure:

```json
{
  "source": "justinevans4040-cloud/wakecodex@97b107389fca1f0f9886aa66e76774c41d18991e",
  "artifacts": [],
  "agents": [],
  "packs": [],
  "runtime_entry_points": [],
  "deployment_state_mutators": [],
  "execution_evidence": [],
  "unresolved": []
}
```

Populate it only from inspected source content. Do not infer runnable status from filenames or manifest flags.

- [ ] **Step 4: Classify `deploy_directives.py`**

Verify whether it invokes an executable agent/runtime or only changes manifest/configuration state. Record one of `CONFIG_ONLY`, `EXECUTABLE_CANDIDATE`, or stronger only from direct code evidence.

- [ ] **Step 5: Classify the Forge CLI**

Inspect `src/wake_automation/commands/main.py` and `docs/WAKE_FORGE.md`. Explicitly record whether a general-purpose agent/pack execution command exists. Separate `init`, `validate`, and `list` capabilities from execution.

- [ ] **Step 6: Classify dashboard worker sources**

Inspect `apps/wake-dashboard/service/server.mjs` for Houston, Forge-pack, inventory, lease-registry, and model-provider paths. Record how each source is classified and how an active agent is actually invoked.

- [ ] **Step 7: Commit**

```bash
git add recovered/github/wakecodex evidence/inventory/wakecodex-sales-runtime-index.json provenance/artifacts.yaml docs/recovery/recovery-log.md docs/recovery/unresolved-items.md
git commit -m "recovery: capture wakecodex sales runtime evidence"
```

---

### Task 3: Recover the Google Drive Sales Doctrine and Houston Runtime References

**Files:**
- Create recovered copies under: `recovered/google-drive/`
- Modify: `provenance/artifacts.yaml`
- Modify: `docs/recovery/source-map.md`
- Modify: `docs/recovery/recovery-log.md`
- Modify: `docs/recovery/unresolved-items.md`

**Interfaces:**
- Consumes: Drive source IDs from Task 1.
- Produces: preserved doctrine/runtime-location evidence used to determine whether an older executable Houston path should be reconnected.

- [ ] **Step 1: Recover the complete contents of `Master Agents Registry`**

Preserve it as:

```text
recovered/google-drive/Master Agents Registry.txt
```

Record the original Google Drive document ID in provenance. Extract into the artifact record the exact agent IDs/names for `sales_hunter`, `sales_hunter_super`, Lead Intake, Marketing, Ops, and any command/routing roles that are explicitly listed.

- [ ] **Step 2: Recover the complete contents of `.py we need to learn`**

Preserve it as:

```text
recovered/google-drive/.py we need to learn.txt
```

Record all exact Windows paths it provides, especially the Houston root and entries for `vanguard_agent_roster.py`, `deploy_vanguard.py`, `WAKE_OPERATOR/wake_operator_v2.py`, `smoke_test.py`, and the launcher directory. Do not normalize those paths.

- [ ] **Step 3: Recover `work-the-road-playbook.md`**

Preserve its original filename under `recovered/google-drive/`. Record the Sales Hunter field drill/cadence exactly enough in provenance notes to link later field testing back to existing doctrine.

- [ ] **Step 4: Recover `QRA_BARRACKS_UPGRADED.md` source content**

Preserve it under its original title-derived filename. Record the Sales Hunter role, prime directive, and standalone sales/ops relationships as documentation evidence, not executable evidence.

- [ ] **Step 5: Record the Houston path conflict**

Create a single unresolved-item entry comparing the historical Houston path documented in Drive with the path used by the current dashboard. The item must remain unresolved until the Lenovo is reachable and both paths can be checked directly.

- [ ] **Step 6: Commit**

```bash
git add recovered/google-drive provenance/artifacts.yaml docs/recovery/source-map.md docs/recovery/recovery-log.md docs/recovery/unresolved-items.md
git commit -m "recovery: capture sales doctrine and Houston runtime references"
```

---

### Task 4: Build the Evidence-Backed Sales Execution Chain

**Files:**
- Create: `docs/architecture/sales-chain.md`
- Create: `docs/testing/verification-matrix.md`
- Modify: `provenance/artifacts.yaml`

**Interfaces:**
- Consumes: Tasks 2 and 3 recovered evidence.
- Produces: the single source of truth for which sales-chain components are definitions, assisted workflows, executable candidates, or proven workers.

- [ ] **Step 1: Create the sales-chain table**

Use these rows unless source evidence proves a row does not exist:

```text
Founder Mission Intake
WAKE Operator / Runtime Router
Marketing Cluster
Sales Hunter
Sales Hunter Super
Lead Intake & Follow-Up Cluster
Comms / Approval Boundary
Metrics / Evidence Capture
Founder Opportunity Radar
```

For each row record: source artifact, identifier, purpose, current source classification, activation state if present, executable entry point if present, human approval boundary, and unresolved dependency.

- [ ] **Step 2: Separate definitions from execution**

Every row must use one of these evidence classes:

```text
DOCUMENTED_ONLY
CONFIG_ONLY
ASSISTED_WORKFLOW
EXECUTABLE_CANDIDATE
TEST_BACKED
MACHINE_VERIFIED
FIELD_VERIFIED
UNKNOWN
```

A manifest marked active cannot exceed `CONFIG_ONLY` without a runtime path. A dashboard-assisted LLM profile cannot be labeled an independent worker unless source proves independent execution/handoff behavior.

- [ ] **Step 3: Create the verification matrix**

For each sales-chain component add checks for:

```text
Definition found
Source preserved
Syntax/format parsed
Entrypoint found
Dependencies identified
Can be invoked without editing source
Produces observable output
Persists evidence/logs
Respects approval boundary
Machine verified
Field verified
```

Values are `PASS`, `FAIL`, `BLOCKED`, or `NOT TESTED`, each with an evidence reference.

- [ ] **Step 4: State the current missing bridge in one sentence**

The sentence must be derived from the matrix, not pre-decided. Format:

```text
The smallest missing bridge is: <exact connection>, because <evidence-backed reason>.
```

- [ ] **Step 5: Commit**

```bash
git add docs/architecture/sales-chain.md docs/testing/verification-matrix.md provenance/artifacts.yaml
git commit -m "docs: map evidence-backed sales execution chain"
```

---

### Task 5: Prepare Machine Verification Without Changing the Runtime

**Files:**
- Create: `docs/testing/lenovo-houston-verification.md`
- Create: `docs/testing/dell-support-verification.md`
- Modify: `docs/recovery/unresolved-items.md`

**Interfaces:**
- Consumes: exact historical/current paths found in Tasks 2-4.
- Produces: copy/paste verification sequences to run when the Lenovo and Dell are reachable.

- [ ] **Step 1: Write the Lenovo path-verification sequence**

The checklist must test both the dashboard-configured Houston root and the historical Drive-documented Houston root, then locate these filenames without moving or modifying them:

```text
vanguard_agent_roster.py
deploy_vanguard.py
wake_operator_v2.py
smoke_test.py
```

- [ ] **Step 2: Write the Lenovo runtime smoke-test sequence**

The sequence must first capture Python version, dependency environment, file hashes, and help/CLI output before attempting an agent task. External communications remain disabled.

- [ ] **Step 3: Write the Dell support checklist**

Limit the Dell checklist to services that can materially support the sales runtime: Tailscale reachability, expected local model/provider endpoints, Redis or other explicitly discovered dependencies, and logs. Do not install anything from this plan.

- [ ] **Step 4: Mark all machine-only checks `BLOCKED` until the devices are reachable**

Do not infer machine state from old documentation or Tailscale screenshots.

- [ ] **Step 5: Commit**

```bash
git add docs/testing/lenovo-houston-verification.md docs/testing/dell-support-verification.md docs/recovery/unresolved-items.md
git commit -m "docs: prepare live runtime verification"
```

---

### Task 6: Define the First Internal Sales Field Test

**Files:**
- Create: `docs/testing/field-test-plan.md`
- Create: `evidence/field-tests/README.md`

**Interfaces:**
- Consumes: evidence-backed sales chain and the smallest missing bridge from Task 4.
- Produces: a real internal dogfooding mission that tests the same tooling ForgeFront intends to sell.

- [ ] **Step 1: Define the mission boundary**

The first field test uses an existing ForgeFront product or packaged service as the offer. It does not invent a new product solely for the test.

- [ ] **Step 2: Define the initial Sales Hunter drill**

Use the existing doctrine target of 20 fit-checked prospects and a three-touch sequence if that instruction is confirmed in recovered source. If recovered source differs, use the recovered source value and record the difference.

- [ ] **Step 3: Keep external sends approval-gated**

The system may research, score, draft, route, and prepare. Actual outbound email/SMS/social posting remains founder-approved during this first run.

- [ ] **Step 4: Define evidence fields**

Capture at minimum:

```text
mission_id
started_at
completed_at
offer
agent_or_pack
runtime_path
model_provider
input_reference
output_reference
elapsed_time
retries
founder_corrections
qc_failures
unsupported_claim_flags
handoff_result
lead_fit_score
asset_match
outreach_approved
outreach_sent
response_received
pipeline_stage
booked_call
sale
revenue
notes
```

- [ ] **Step 5: Define the field-verification gate**

No component becomes `FIELD_VERIFIED` merely for generating copy. It must complete its assigned part of the real mission and leave evidence sufficient to reproduce what happened.

- [ ] **Step 6: Commit**

```bash
git add docs/testing/field-test-plan.md evidence/field-tests/README.md
git commit -m "docs: define internal sales field test"
```

---

## Self-Review Results

- **Spec coverage:** This plan covers evidence capture, provenance, runtime classification, sales-chain mapping, machine-verification preparation, and first-field-test definition. It intentionally does not implement a runtime bridge because the bridge must be selected from recovered evidence first.
- **Placeholder scan:** No `TBD`, `TODO`, or unspecified implementation placeholders are present. Missing-source behavior is explicitly defined.
- **Type/name consistency:** Source IDs, artifact statuses, sales-chain names, and verification values are defined once and reused consistently.

## Exit Condition

This plan is complete when the repository can answer, with evidence, all of the following:

1. Where are the strongest current Sales Hunter definitions?
2. Where is the strongest known executable runtime?
3. How does the current dashboard invoke agents?
4. What do the current Forge packs actually execute versus merely describe/configure?
5. Is Houston still present on the Lenovo, and at which path?
6. What exact connection is missing between the sales definitions/packs and a real runtime?
7. What is the smallest change required before the first real internal sales run?

Only after those answers are evidence-backed should a second implementation plan create or repair the runtime bridge.
