# WAKE Runtime Recovery Repository Design

**Status:** Approved direction / initialization spec  
**Repository:** `justinevans4040-cloud/wake--runtime--recovery`  
**Visibility:** Private  
**Purpose:** Recover, preserve, validate, reconcile, and reconnect existing WAKE / ForgeFront runtime and sales-agent assets without rewriting history or silently renaming IP.

## 1. Mission

This repository is a professional recovery and integration workspace for the existing WAKE runtime, agent definitions, Forge packs, sales machinery, test evidence, and related execution components discovered across Google Drive, existing GitHub repositories, and later the founder's local machines.

The goal is not to invent a replacement platform. The goal is to establish a trustworthy, searchable, judge-grade technical record of what already exists; identify which components actually execute; recover the strongest versions; and connect the minimum missing pieces required for a real internal ForgeFront sales mission.

## 2. Non-Negotiable Rules

1. **Recovered originals are immutable evidence.** Files copied into `recovered/` are never cleaned up, reformatted, renamed internally, or silently repaired.
2. **Every recovered artifact gets provenance.** Source location, source type, retrieval date, known original path, and verification state must be recorded.
3. **No IP renaming by inference.** Historical names are preserved. A discovered alias does not become a canonical rename.
4. **Repairs are separate artifacts.** Fixed or normalized versions live under `runtime/`, `agents/`, `packs/`, or `integration/`, never over the recovered source.
5. **No fake deployment claims.** A manifest being active, a launcher existing, or JSON being changed does not count as runtime execution.
6. **Execution status must be evidence-based.** Status labels are limited to documented, parsed, test-backed, machine-verified, or live-field-verified states.
7. **Founder approval remains the external-action boundary.** Outreach, publishing, scheduling, pricing commitments, and other outside actions remain review-gated until explicitly changed.
8. **Secrets never enter the repository.** API keys, tokens, credentials, private account cookies, Tailscale auth material, and customer PII are excluded.
9. **Source systems remain untouched during recovery.** Google Drive, existing repositories, and local-machine originals are evidence sources; this repository receives copies and integration work.
10. **Searchability is a first-class requirement.** Names, aliases, source paths, agent IDs, pack IDs, runtime roles, and status terms must be easy to locate with ordinary GitHub search.

## 3. Repository Architecture

```text
wake--runtime--recovery/
├── README.md
├── LICENSE-NOTICE.md
├── SECURITY.md
├── CONTRIBUTING.md
├── .gitignore
├── .gitattributes
│
├── docs/
│   ├── architecture/
│   │   ├── runtime-map.md
│   │   ├── sales-chain.md
│   │   └── execution-boundaries.md
│   ├── recovery/
│   │   ├── recovery-log.md
│   │   ├── source-map.md
│   │   ├── unresolved-items.md
│   │   └── naming-and-alias-notes.md
│   ├── testing/
│   │   ├── verification-matrix.md
│   │   └── field-test-plan.md
│   └── superpowers/specs/
│
├── provenance/
│   ├── sources.yaml
│   ├── artifacts.yaml
│   └── hashes/
│
├── recovered/
│   ├── google-drive/
│   │   ├── houston/
│   │   ├── tier-zero/
│   │   ├── consolidated-python/
│   │   └── misc/
│   ├── github/
│   │   ├── wakecodex/
│   │   ├── wake-engine/
│   │   └── other/
│   └── local-machines/
│       ├── lenovo/
│       └── dell/
│
├── runtime/
│   ├── houston/
│   ├── tier-zero/
│   ├── wake-operator/
│   └── adapters/
│
├── agents/
│   ├── sales/
│   │   ├── sales-hunter/
│   │   ├── sales-hunter-super/
│   │   └── founder-opportunity-radar/
│   ├── command/
│   ├── validation/
│   └── support/
│
├── packs/
│   ├── marketing/
│   ├── lead-intake-followup/
│   ├── content-creator/
│   ├── operations-support/
│   └── other/
│
├── integration/
│   ├── mission-routing/
│   ├── pack-runtime-bridge/
│   ├── telemetry/
│   └── approval-gates/
│
├── tests/
│   ├── recovered/
│   ├── runtime/
│   ├── integration/
│   └── fixtures/
│
├── evidence/
│   ├── smoke-tests/
│   ├── runtime-receipts/
│   ├── field-tests/
│   └── screenshots/
│
└── scripts/
    ├── inventory/
    ├── validation/
    └── recovery/
```

## 4. Artifact Status Model

Every meaningful artifact is tracked with one of the following statuses:

- `DISCOVERED` — location or reference found, content not yet fully inspected.
- `RECOVERED` — source content copied into this repository with provenance.
- `PARSED` — syntax/format can be read successfully.
- `DOCUMENTED_ONLY` — describes intended behavior but is not executable evidence.
- `CONFIG_ONLY` — manifest/profile/configuration exists but does not itself execute.
- `EXECUTABLE_CANDIDATE` — code path appears runnable but has not been proven in target environment.
- `TEST_BACKED` — supplied or reconstructed tests pass in a controlled environment.
- `MACHINE_VERIFIED` — executed successfully on Lenovo or Dell with captured evidence.
- `FIELD_VERIFIED` — completed a real internal mission with measurable output.
- `BROKEN` — reproducible failure exists and is recorded.
- `SUPERSEDED` — retained for history but a stronger version is identified.
- `UNKNOWN` — evidence is insufficient.

No component may be promoted to `MACHINE_VERIFIED` or `FIELD_VERIFIED` from documentation or manifest state alone.

## 5. Provenance Contract

Each recovered artifact must have a provenance record containing at minimum:

```yaml
artifact_id: unique-stable-id
name: original filename or artifact name
source_type: google_drive | github | lenovo | dell | other
source_location: exact URL, repository/path, or original machine path
retrieved_at: ISO-8601 timestamp
original_path: original local path when known
content_hash: sha256 when bytes are available
recovery_status: DISCOVERED | RECOVERED | ...
related_ids: []
notes: ""
```

If the same artifact appears in multiple locations, each source copy is preserved or referenced independently before deduplication decisions are made.

## 6. Sales Runtime Target

The first integration target is intentionally narrow:

```text
Founder mission
   ↓
WAKE Operator / runtime router
   ↓
Marketing support
   ↓
Sales Hunter / Sales Hunter Super
   ↓
Lead Intake & Follow-Up
   ↓
Comms / QC / approval boundary
   ↓
Founder-approved external action
   ↓
Metrics + Founder Opportunity Radar
   ↓
Evidence / product feedback
```

The first field mission must use existing ForgeFront assets as the offers being sold so the sales run simultaneously tests the products, runtime, handoffs, and evidence collection.

## 7. Known Current Findings To Preserve

The recovery process begins with these already-established observations:

- Current `wakecodex` contains structured WAKE Forge packs for Marketing, Lead Intake & Follow-Up, Content Creator, Operations Support, Service Business Dispatch, QRA Incident Response, Security Deployment, and related packs.
- Current Forge CLI supports pack creation, validation, and listing, but a general agent execution command has not yet been verified.
- `deploy_directives.py` mutates manifest state/directives and prints deployment-success language; that alone does not instantiate agents.
- The current dashboard service can discover agents from Houston, Forge packs, inventory, and lease data; Houston entries are treated as stronger runtime workers than ordinary inventory entries.
- Sales Hunter and Sales Hunter Super are visible in inventory, but their executable connection into the current runtime has not yet been proven.
- Google Drive documentation points to a Houston runtime containing `vanguard_agent_roster.py`, `deploy_vanguard.py`, `WAKE_OPERATOR/wake_operator_v2.py`, and `smoke_test.py`.
- Google Drive also contains a separate tested Tier Zero full-stack runtime candidate.
- A path mismatch may exist between the Houston path expected by the current dashboard and the historical Houston path documented in Drive.
- Live Lenovo/Dell verification is deferred until the machines are reachable again.

These are starting hypotheses/evidence points, not final canonical conclusions.

## 8. Recovery Flow

### Phase A — Evidence Capture

- Recover source files already located in Drive and GitHub.
- Preserve originals byte-for-byte when possible.
- Record source paths and hashes.
- Do not merge duplicates yet.

### Phase B — Runtime Classification

- Parse Python/JSON/JS/Markdown artifacts.
- Identify entry points, imports, dependencies, launchers, queues, APIs, persistence, and approval mechanisms.
- Separate documentation, configuration, assisted workflows, and actual execution code.

### Phase C — Lineage Reconciliation

- Compare Houston, Tier Zero, current `wakecodex`, Wake Engine, and related implementations.
- Track aliases without forcing renames.
- Identify strongest implementation per capability.

### Phase D — Minimal Integration

- Reconnect only the missing runtime links needed for the sales mission.
- Prefer adapters over rewrites.
- Preserve REVIEW mode and founder approval gates.
- Add evidence logging where an existing mechanism is insufficient.

### Phase E — Machine Verification

When Lenovo/Dell are online:

- Verify historical paths.
- Run smoke tests.
- Capture versions, dependencies, logs, and failures.
- Promote status only from actual execution evidence.

### Phase F — Internal Field Test

- Run a real ForgeFront sales mission.
- Use existing ForgeFront products/packs as inventory.
- Capture lead quality, agent outputs, interventions, failures, handoff quality, responses, stage movement, and revenue outcomes.

## 9. Error Handling and Safety

- Missing source: record as unresolved; never fabricate content.
- Conflicting copies: preserve both and mark conflict until comparison is complete.
- Broken code: record the original failure before creating a repaired version.
- Missing dependency: document exact dependency and environment; do not mark code broken solely because the recovery environment lacks the original dependency.
- External-action code: keep disabled/review-gated until explicit founder approval and machine verification.
- Credentials found during recovery: do not commit; record only that a secret was detected and where remediation is required.
- Generated success text without execution evidence is classified as presentation/state mutation, not deployment proof.

## 10. Testing Strategy

Testing is layered so a passing low-level check is never confused with production readiness:

1. **Static integrity** — file readable, JSON valid, Python/JS parses.
2. **Unit behavior** — isolated functions/components behave as expected.
3. **Import/dependency smoke** — runtime imports and required packages resolve.
4. **Integration** — routing, handoffs, queues, persistence, approval boundaries.
5. **Machine execution** — Lenovo/Dell execution with captured logs.
6. **Field execution** — actual internal sales mission.

Evidence is stored under `evidence/` and linked from `docs/testing/verification-matrix.md`.

## 11. Judge-Grade Repository Standard

A reviewer landing on the repository should be able to answer within minutes:

- What is this repository for?
- What is recovered evidence versus active code?
- What actually runs today?
- What remains unverified?
- Where did each important artifact come from?
- What is the architecture?
- How is safety/approval handled?
- How is the system tested?
- What is the first real business mission?

The root README will therefore prioritize a concise mission statement, architecture map, verified-status table, quick navigation, recovery methodology, current test state, and next verification gates.

## 12. Definition of Done For Initial Recovery

Initial recovery is complete when:

- the key Drive and GitHub sales/runtime assets have provenance-backed copies or references;
- Houston and Tier Zero runtime candidates are classified;
- Sales Hunter, Marketing, Lead Intake, WAKE Operator, and Opportunity Radar have traceable definitions;
- every component in the sales chain has a documented execution state;
- the smallest missing runtime bridge is identified;
- no source originals were overwritten;
- secrets are excluded;
- the repository is understandable without relying on chat history;
- a machine-verification checklist is ready for the Lenovo/Dell;
- the first internal field-test plan is documented.

## 13. Scope Boundary

This repository does **not** attempt to catalog every piece of ForgeFront intellectual property or replace the separate hard-drive/IP sweep. It remains focused on the WAKE runtime and the sales-agent execution chain required for the current internal dogfooding mission.
