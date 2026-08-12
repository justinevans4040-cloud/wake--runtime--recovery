# Hostile Runtime Audit — WAKE / ForgeFront Sales Engine Dependency Surface

**Date:** 2026-08-11  
**Audit mode:** hostile / zero-theater  
**Primary source repository:** `justinevans4040-cloud/wakecodex`  
**Audited source commit:** `541e777232fe2af0c5d5492d993dc6bc0f33ed83`  
**Recovery repository:** `justinevans4040-cloud/wake--runtime--recovery`  
**Sales Engine implementation status at audit start:** design/spec only; no `integration/sales_engine_v1/` implementation present in the recovery tree.

## 1. Evidence Standard

This audit assumes every capability claim is false until source, tests, or direct runtime evidence proves it.

Classification:

- **PROVEN** — direct source evidence plus fresh executable evidence where the environment permits it.
- **PARTIAL** — implementation exists, but verification, failure handling, or coverage is incomplete.
- **FAILED** — source directly contradicts the intended behavior, contains a reproducible logic defect, or violates a required control boundary.
- **UNVERIFIED** — documentation/configuration/definition exists, but executable behavior is not proven.

A test file is not counted as passing evidence unless that revision's tests were actually executed. A configuration field is not proof that a service is operational. A manifest is not proof that its declared artifact exists. A placeholder is not successful execution.

## 2. Scope

This report covers every code component currently identified on the proposed Sales Engine dependency/reuse path plus high-impact local control surfaces that could affect the same machine/runtime:

- WAKE Industrial Core v3.2.0 one-paste installer and embedded application
- active `src/wake_automation` core, pipeline, and service modules used or considered for reuse
- publishing queue / local publisher controls
- Forge pack schema/validator
- AEGIS Home Assistant bridge
- WAKE Dashboard local API / runtime-control service
- Sales Hunter / Sales Hunter Super / WAKE Operator executable lineage status
- active test surface and current GitHub CI evidence
- configuration/secret hygiene
- duplicate/archival source drift

Unrelated standalone application products in the broader `wakecodex` monorepo are not claimed as line-by-line audited here because they are not dependencies of Sales Engine V1. Archival duplicate trees are treated as provenance evidence, not canonical runtime, unless their blob matches the current source exactly.

## 3. Verification Performed

### GitHub source

The audit read the active source directly from GitHub at commit `541e777232fe2af0c5d5492d993dc6bc0f33ed83` and inspected the current package tree, tests, configuration, pipeline/service code, dashboard server, and recovered duplicate source snapshots.

### Current CI evidence

For the audited commit:

- combined GitHub status checks: **none**
- GitHub workflow runs associated with the commit: **none**

Therefore the repository contains tests but this audit has **zero CI execution proof for the current commit**.

A local clone could not be established in the audit container because outbound DNS/network access to GitHub is unavailable there. The audit therefore does not claim `pytest` passed.

### Industrial Core executable evidence

Materialized from the ChatGPT Library:

- `WAKE_Industrial_Core_v3.2.0_ONE_PASTE.ps1`
- embedded `wake-industrial.html`
- extracted JavaScript

Measured artifacts:

- PowerShell installer: 30,600 bytes
- embedded HTML: 32,290 bytes
- extracted JavaScript: 21,077 bytes

SHA-256:

- installer: `68acc5129dbe7b89a39e40e54290702e41ac32d97d345600a356c9e71735dfd9`
- HTML: `c7e39c3f61854242ee282b960854a3212ee4333770b130261bb1ba71e88eec7b`
- JavaScript: `1500eb48875a2fc285d54fcc53b140dc9f64db1db0ba81144438e1772eba6d72`

Fresh `node --check` on the extracted JavaScript: **PASS**.

PowerShell Core (`pwsh`) is unavailable in the audit container, so a native PowerShell parser/execution check is **UNVERIFIED**.

## 4. Executive Result

**STATUS: STOP-SHIP for automatic or trusted Sales Engine reuse.**

The codebase contains substantial real implementation. It is not vaporware. It also contains several direct zero-theater violations where the system can report completion/readiness despite placeholder, missing, or failed work; two high-impact local APIs lack authentication; and existing publishing controls contain explicit approval bypasses.

The Sales Engine should be built only after the dependency boundary is narrowed and the failed components below are either repaired with tests or replaced by hardened Sales Engine-specific implementations.

## 5. Stop-Ship Findings

### F-01 — CRITICAL — AEGIS physical-control API has no inbound authentication

**Status:** FAILED  
**Component:** `src/wake_automation/services/aegis_home_assistant_bridge.py`

The bridge exposes HTTP endpoints that can control Home Assistant entities including door locks and garage covers. POST `/command` accepts JSON and executes mapped Home Assistant service calls. The server does not authenticate the inbound caller. Responses advertise `Access-Control-Allow-Origin: *`, permit GET/POST/OPTIONS, and the bind host is configurable. Tests explicitly demonstrate `BRIDGE_HOST=0.0.0.0` as a supported configuration.

**Impact:** If bound beyond loopback, any reachable caller can issue physical-control commands. Even on loopback, unrestricted browser-origin access is not an acceptable trust boundary for lock/garage control.

**Disposition for Sales Engine:** DO NOT REUSE OR CONNECT. Keep physically isolated from sales/runtime integration until authenticated, origin-restricted, authorization-scoped, replay-resistant, and tested.

---

### F-02 — CRITICAL — Publishing approval can be bypassed by design

**Status:** FAILED  
**Components:** `queue_service.py`, `local_publisher_service.py`, CLI

`schedule_queue_items()` forcibly sets each scheduled item's `approval_state` to `approved`.

The local publisher exposes `allow_pending`; when true, REVIEW-mode pending items bypass the approved-state requirement. The CLI exposes this as `local-publisher-run --allow-pending` and `local-publisher-stage --allow-pending`.

**Impact:** Existing queue semantics cannot satisfy the Sales Engine V1 requirement that no external communication can leave the system without explicit founder approval.

**Disposition for Sales Engine:** DO NOT REUSE approval semantics. Build a separate fail-closed approval state machine with no scheduling shortcut and no pending-send override.

---

### F-03 — CRITICAL/HIGH — WAKE Dashboard local API lacks inbound authentication while exposing mutation/execution operations

**Status:** FAILED  
**Component:** `apps/wake-dashboard/service/server.mjs`

The service defaults to loopback but is host-configurable. JSON responses advertise wildcard CORS. No inbound authentication/authorization layer is present in the inspected server request path.

The service exposes POST operations that mutate runtime state and invoke local operations, including agent/cluster activation, publishing review/status updates, staging windows, local asset opening, clipboard actions, workflow/proof execution, pack persistence/deployment, and recursive pack deletion (`fs.rmSync(..., { recursive: true, force: true })`). Request JSON is buffered without a body-size limit.

**Impact:** A powerful local command surface relies primarily on loopback as its security boundary. A bind change, browser-origin interaction, proxy, or local malicious process turns it into a high-impact control plane.

**Disposition for Sales Engine:** DO NOT CONNECT Sales Engine writes/outbound actions to this API until authenticated and capability-scoped. Read-only integration should also be explicit and bounded.

---

### F-04 — HIGH — Placeholder transcription is marked `completed` and propagates downstream

**Status:** FAILED  
**Components:** `transcription_service.py`, transcription pipeline, analysis/clips/metadata/package chain

When neither configured transcription engine is importable, `transcription_service.py` creates synthetic text explaining that the transcription engine is missing and returns engine `placeholder`.

The transcription pipeline still records the transcription stage as `completed`. Analysis then consumes the generated segments; clips, metadata, packaging, and content creation can continue from this synthetic content.

**Impact:** A missing core dependency can generate a successful-looking downstream pipeline from invented placeholder text.

**Disposition for Sales Engine:** PROHIBITED PATTERN. Missing research/data/LLM dependencies must produce `blocked`, `degraded`, or `failed`, never `completed` evidence.

---

### F-05 — HIGH — Sync pipeline logs false success and drops missing sources from retry queue

**Status:** FAILED  
**Component:** `pipelines/sync.py`

For each queued sync item, if `src` is neither a directory nor an existing file, neither copy branch runs. Execution nevertheless logs `Synced <src>`, and the item is not appended to the remaining queue.

**Impact:** Missing source data is reported as synced and is silently removed from retry state.

**Disposition for Sales Engine:** DO NOT REUSE until fixed and covered by negative tests. This directly violates zero-theater evidence requirements.

---

### F-06 — HIGH — State backend can permanently demote SQLite after one transient error; JSON persistence is non-atomic/unlocked

**Status:** FAILED for Sales Engine persistence  
**Components:** `core/state.py`, `core/utils.py`, queue persistence

Any caught `sqlite3.Error` or `OSError` adds the DB path to global `UNAVAILABLE_SQLITE_PATHS`. Subsequent connections in that process intentionally fail for that path. There is no retry/recovery health transition.

Fallback job state and content/sync queues use ordinary JSON `write_text()` with no atomic temp-file replacement, locking, generation/version check, or conflict detection.

**Impact:** A transient SQLite error can permanently change backend behavior for the process. Concurrent writers can lose updates or corrupt JSON state. SQLite and fallback JSON can diverge.

**Disposition for Sales Engine:** DO NOT REUSE. Sales Engine needs its own SQLite transaction layer, migrations, busy timeout/WAL decision, explicit failure modes, and tested crash/restart semantics.

---

### F-07 — HIGH — Industrial Core destructive reset claims recovery export succeeded without verifying it

**Status:** FAILED claim / PARTIAL application  
**Component:** WAKE Industrial Core v3.2.0 embedded app

The app initiates a browser download before destructive database reset and tells the operator that a recovery export "has been downloaded." Browser download initiation is not verified.

Corrupt/invalid storage can also be replaced by an empty recovery DB without preserving the original corrupt payload for forensic recovery. Import sanitization can silently discard invalid records, and revision history is capped at 20 entries.

**Impact:** The operator can receive false assurance immediately before destructive data deletion.

**Disposition for Sales Engine:** Reuse OCCO doctrine/config concepts, not destructive/export semantics as proof. Sales data requires verified export/checksum/write confirmation and quarantine of corrupt state before reset.

---

### F-08 — HIGH/MEDIUM — Forge validation does not enforce the safety fields its schema exposes

**Status:** FAILED as a security/runtime validator  
**Component:** `services/forge_service.py`

The validator checks required top-level fields, schema version, kind, runtime mode, required core fields, and artifact-file existence.

It does not enforce `runtime.kill_switch`, `runtime.human_approval_required`, permissions, enabled tools, destructive-action policy, or authority limits. A pack can therefore print `Validation passed` while violating control expectations.

**Disposition for Sales Engine:** Forge manifest may be reused as metadata only until validation is hardened with policy checks and hostile fixtures.

---

### F-09 — HIGH/MEDIUM — Drop Week generator has a direct runtime type error

**Status:** FAILED  
**Component:** `services/drop_week_service.py`

The service converts the template path to `str` and passes it to `read_json`. Current `core/utils.py::read_json` expects a `Path` and calls `.read_text()` on the argument.

**Result:** The path reaches a string object with no `.read_text()` method.

No dedicated `test_drop_week_service.py` exists in the active test directory.

**Disposition:** Fix before any reuse; this is a concrete wiring failure, not a theoretical risk.

---

### F-10 — MEDIUM/HIGH — No CI execution evidence for audited commit

**Status:** UNVERIFIED  
**Component:** repository verification process

The current commit has no GitHub combined status checks and no associated workflow run returned by GitHub. Eleven test files exist, but this audit has no evidence that they were executed against the current commit.

**Disposition:** No module may be called regression-safe on the basis of repository tests alone. Add CI and require fresh green evidence before integration.

## 6. Additional Findings

### F-11 — MEDIUM — Clips stage can report completion even when requested renders fail

`run_clips(..., render=True)` records per-candidate render status but still marks the clips stage `completed` regardless of render success count.

**Sales Engine rule:** completion must be tied to explicit success criteria, not merely the end of a function.

---

### F-12 — MEDIUM — Analysis `confidence` is an uncalibrated heuristic presented numerically

The analysis service is a keyword heuristic. Unknown/no-hit content defaults to primary brand `WAKE`. Confidence begins at 0.55 and rises from hit count; it is not statistically calibrated. Reason text can call the result a "Strong fit" even when themes are absent.

Only a minimal positive-case unit test is present.

**Disposition:** Keep only if renamed/reframed as heuristic score, not confidence. Do not transfer this semantics to lead scoring.

---

### F-13 — MEDIUM — Ingest integrity is weaker than recovery requirements

Ingest uses SHA-1 for deduplication, second-resolution timestamp IDs, and does not hash-verify archive/working copies after copying. A single-file `--source` bypasses the configured allowed-extension filter because the explicit file is accepted directly.

**Disposition:** Sales/IP recovery ingestion should use SHA-256, collision-safe IDs, allowed-type validation for both file/folder input, and post-copy verification.

---

### F-14 — MEDIUM — Packaging declares output capabilities without proving the artifact exists

`build_package_manifest()` writes `vertical_export.enabled = True`, `9:16`, and `1080x1920`, but the function itself does not produce or verify such an export.

**Disposition:** Treat as requested/declared target specification, not readiness or output evidence.

---

### F-15 — MEDIUM — Publisher `ready` means configured fields, not operational publisher health

`publisher_prerequisite_report()` marks ready when three credential/ID fields are non-placeholder. It does not authenticate to Meta, check token expiry/scopes, verify account relationships, or test API reachability.

**Disposition:** Rename to `configuration_complete` or add real health verification before treating it as readiness.

---

### F-16 — MEDIUM — Default publishing kill switch is fail-open

`AppConfig.publishing_kill_switch` defaults to `False` when the field is missing. `config/settings.template.json` also ships `kill_switch: false`.

The current committed local settings file has the kill switch enabled, but safe architecture should not depend on a particular local config snapshot.

**Disposition:** Any Sales Engine outbound control defaults to locked/off if configuration is missing or invalid.

---

### F-17 — MEDIUM — Configuration load has side effects before schema validation

`AppConfig.load()` parses JSON, expands tokens/environment variables, then immediately creates configured directories. There is no complete schema validation before these filesystem writes.

Token expansion also applies environment-variable expansion to every string, not only path/config fields.

**Disposition:** Sales Engine configuration should parse -> validate -> normalize -> then create resources.

---

### F-18 — MEDIUM — Repository has canonical/archival source drift

The repository contains current source plus multiple recovered/package copies under `artifacts/WAKE_Vanguard_Agents_Source_For_Son/...` and `_previous_damien_package/...`.

Some files are byte-identical to current source (for example the inspected `core/state.py` blob), while others, including archived local publisher code, are older/different.

The committed egg-info `SOURCES.txt` is also stale relative to the current package and omits newer service files.

**Disposition:** Establish a canonical-source manifest and hash-based provenance. Never import/run code from `artifacts/` automatically.

---

### F-19 — MEDIUM — `.gitignore` policy is already violated by committed local config snapshots

`.gitignore` specifies `config/settings.local.json` and backup variants should be ignored, but `config/settings.local.json` and a pre-publish local snapshot are tracked in the audited tree.

The two inspected files currently contain placeholder credential values, not discovered live secrets. Secret-pattern searches for common GitHub tokens, Google API-key prefixes, and PEM private keys returned no hits in this sweep.

**Disposition:** Repository hygiene is failed even though the inspected current values are not live secrets. Remove tracked local configs from canonical source and add pre-commit/CI secret scanning.

---

### F-20 — MEDIUM — Dashboard capability prompt contains hard-coded environment claims

The dashboard system prompt states that a particular Python runtime is "fully configured" with a long list of libraries. This is hard-coded text, not generated from a runtime health probe.

**Impact:** The assistant can be primed with machine capabilities that are stale or false.

**Disposition:** Generate runtime capability context only from measured health checks.

---

### F-21 — MEDIUM — Dashboard local fallback is conversational simulation, not agent execution

The `chatWithLocal()` fallback returns templated natural-language responses for status, mission, save/remember, and other intents. It does not perform the described operation merely because it says "Command received" or similar language.

The code does label the provider as local/local-fallback, which is positive, but product UI must not treat these text responses as execution receipts.

**Disposition:** Separate `chat_response` from `executed_action` and require action receipts for any operation claim.

## 7. Components With Useful Real Implementation

The hostile audit is not a conclusion that everything is unusable.

### PROVEN/PARTIAL positive evidence

- Industrial Core extracted JavaScript passes fresh Node syntax validation.
- Industrial Core uses DOM text APIs rather than identified `innerHTML`/`eval` style execution in the extracted application sweep.
- Industrial Core installer structurally backs up prior app/icon/shortcut assets, validates embedded markers, rejects external HTTP(S) dependencies in the embedded HTML, computes post-install hashes, verifies shortcut target, and has rollback code.
- `media_service.py` uses argument-list subprocess execution rather than shell-string execution and checks return codes.
- `safety_service.py` performs path containment checks and blocks detected PII/media anomalies before posting.
- Content Creator and Content Foundry create items as pending by default and apply safety scanning.
- Current local publisher checks the kill switch, posting windows, daily cap, cadence, platform disable list, and current safety enforcement before individual publish actions.
- Forge scaffolding defaults new packs to REVIEW, kill switch enabled, human approval required, and read-only permissions.
- AEGIS uses an allowlisted logical-key -> entity mapping rather than accepting arbitrary Home Assistant entity IDs from the incoming command payload.

These are useful patterns, but they do not erase the stop-ship findings.

## 8. Test-Surface Audit

The active repository contains 11 test files:

1. `test_aegis_home_assistant_bridge.py`
2. `test_analysis_service.py`
3. `test_config.py`
4. `test_content_creator_cluster.py`
5. `test_content_foundry.py`
6. `test_design_service.py`
7. `test_forge_service.py`
8. `test_local_publisher_service.py`
9. `test_publisher_service.py`
10. `test_state.py`
11. `test_utils.py`

Important missing direct test modules include:

- ingest pipeline
- transcription pipeline/service placeholder failure semantics
- analysis pipeline
- clips pipeline/render failure semantics
- metadata pipeline/service
- packaging pipeline/service
- sync pipeline missing-source behavior
- queue service scheduling/approval bypass
- safety service hostile cases
- drop-week service
- media service
- platform profiles
- CLI integration
- dashboard server authentication/authorization/body limits/destructive routes
- Industrial Core destructive/export/recovery behavior

The local-publisher test file verifies that REVIEW mode filters pending items when `allow_pending=False`; no source search hit was found for a test using `allow_pending=True` to demonstrate/control the bypass.

AEGIS tests verify state mapping, service calls, configuration, and explicitly support `BRIDGE_HOST=0.0.0.0`; there are no inbound authentication tests because the bridge has no inbound authentication mechanism.

## 9. Sales Hunter / WAKE Operator Runtime Truth

### Sales Hunter

**Status:** UNVERIFIED as executable current runtime.

Definitions, roster entries, productization lineage, and recovered doctrine exist. Current dashboard inventory has treated Sales Hunter/Sales Hunter Super as placeholders/non-deployable in prior recovery evidence. No current canonical `sales_hunter` runtime implementation was proven in this audit.

### WAKE Operator / Houston

**Status:** PARTIAL lineage / UNVERIFIED historical executable.

A current `wake_operator_runtime` pack definition exists, but searches for the historical `wake_operator_v2.py` executable in current `wakecodex` did not produce the canonical runtime file. CrewAI / SEP-1686 claims remain largely lineage/documentation evidence until the machine-local historical runtime is recovered and executed.

### Recovery repository

The private recovery tree at audit start contains the Sales Engine V1 design, recovery docs, copied/recovered manifests, provenance, and evidence files. It does **not** contain a built `integration/sales_engine_v1/` implementation at the audited recovery commit.

Therefore there is no Sales Engine V1 runtime to call "working" yet.

## 10. Industrial Core Detailed Disposition

**Reuse:** doctrine/configuration concepts only after hardening.

Do not use its browser-local node store as the Sales Engine CRM/database.

Required changes before trusted destructive use:

- atomic/persist-confirmed storage writes;
- preserve corrupt original storage before recovery/reset;
- verified export artifact before destructive nuke;
- explicit rejected-record counts on import;
- stronger revision retention policy or exportable history;
- tests for quota failure, corrupt localStorage, failed import, failed export, restore failure, and nuke recovery.

Installer improvements:

- backup IDs with collision-resistant timestamp/UUID rather than second resolution;
- deployment manifest rollback/transaction semantics;
- distinguish "process launched" from "application healthy";
- compare payload hashes against expected trusted hashes when supply-chain integrity matters;
- run native PowerShell parse/install tests on Windows before release.

## 11. Sales Engine V1 Reuse Matrix

| Component | Current status | Sales Engine decision |
|---|---|---|
| Industrial Core OCCO model | PARTIAL / useful | Reuse as doctrine/config contract |
| Industrial Core browser storage | FAILED for sales-state role | Do not reuse as CRM DB |
| `core/config.py` | PARTIAL | Borrow patterns only; validate first/fail closed |
| `core/utils.py` | PARTIAL | Borrow subprocess list-args; replace SHA-1/non-atomic JSON |
| `core/state.py` | FAILED for sales | Replace with hardened SQLite store |
| ingest pipeline | FAILED integrity bar | Rewrite/harden before evidence ingestion |
| transcription fallback | FAILED | Never reuse placeholder-completed pattern |
| analysis scoring | PARTIAL/semantic failure | Do not reuse as Sales ICP confidence |
| clips pipeline | FAILED completion semantics | Not Sales Engine dependency |
| metadata templating | PARTIAL | Optional copy-generation utility only |
| packaging manifest | PARTIAL | Treat fields as desired spec, not proof |
| sync pipeline | FAILED | Fix before any recovery/evidence sync reuse |
| content creator | PARTIAL | Keep pending/safety concepts only |
| content foundry | PARTIAL | Optional templating; not intelligence proof |
| design service | PARTIAL static review | Optional asset lane, isolate from sales core |
| media service | PROVEN static pattern | Safe subprocess pattern worth reusing |
| platform profiles | PROVEN declarative | Optional |
| queue service | FAILED hard approval requirement | Do not reuse approval/scheduling semantics |
| publisher prereq | PARTIAL/theater label | Do not use as operational health proof |
| local publisher | PARTIAL implementation / FAILED hard-gate compatibility | Outbound adapter only after bypass removal + tests |
| safety service | PARTIAL | Reuse path checks concept; sales PII rules need different policy |
| Forge scaffold | PARTIAL/useful defaults | Reuse after validator hardening |
| Forge validator | FAILED security-policy role | Harden before trusted validation |
| Drop Week | FAILED runtime | Repair separately |
| AEGIS bridge | CRITICAL FAILED | Isolate completely |
| Dashboard server | CRITICAL/HIGH FAILED control plane | Do not connect until authenticated/scoped |
| Sales Hunter executable | UNVERIFIED | Build contract adapter; preserve provenance |
| Sales Hunter Super executable | UNVERIFIED | Defer until base runtime proven |
| WAKE Operator historical runtime | UNVERIFIED | Adapter boundary only; no dependency on unproven runtime |

## 12. Required Remediation Before Sales Engine Implementation

The Sales Engine build should not attempt to "fix everything in WAKE." It should establish a hardened boundary and repair only dependencies it truly needs.

### Mandatory before first live sales test

1. Build a new Sales Engine persistence layer; do not inherit current JSON fallback behavior.
2. Build a new approval state machine with no `allow_pending` or scheduling auto-approval path.
3. Define explicit execution receipts: generated, reviewed, approved, attempted, sent, failed are distinct states.
4. Define evidence/provenance records; no placeholder can enter a completed/qualified state.
5. Use SHA-256 for imported prospect/source evidence.
6. Add atomic writes/transactions and restart/crash tests.
7. Add hostile tests before each implementation module (TDD).
8. Keep Sales Engine disconnected from AEGIS and unauthenticated dashboard mutation endpoints.
9. Treat Sales Hunter and WAKE Operator as interface identities until actual runtimes are proven.
10. Add CI so the exact commit used for a field test has fresh green evidence.

### Mandatory before any automatic outbound capability

Automatic outbound remains out of V1 scope. Before it is ever enabled:

- explicit founder approval must be non-bypassable;
- outbound adapter must verify approved immutable payload/hash;
- no CLI/runtime override may convert pending -> sendable;
- provider health and credentials must be verified, not inferred from configured strings;
- idempotency and duplicate-send protection must exist;
- rate/cadence/circuit-breaker tests must pass;
- receipts must distinguish submitted vs confirmed-sent;
- rollback/kill behavior must be tested.

## 13. Zero-Theater Rules for the Build

The following rules are now audit requirements for Sales Engine V1:

1. **No placeholder may produce `completed`.**
2. **No configuration field may be called operational readiness without a real probe.**
3. **No generated manifest may be treated as an existing artifact without file/hash verification.**
4. **No failed/missing copy or sync may log success.**
5. **No heuristic number may be labeled confidence unless calibration is defined and tested.**
6. **No scheduling function may grant approval.**
7. **No `allow_pending`, `force_send`, or equivalent outbound bypass.**
8. **No external/action claim without an execution receipt.**
9. **No test-pass claim without fresh command/CI output for the exact commit.**
10. **No recovered historical definition may be called executable until it runs under verification.**
11. **No local HTTP API gets trust merely because its default bind is loopback.**
12. **No destructive operation claims a backup exists until backup existence and integrity are verified.**

## 14. Final Audit Decision

WAKE contains significant real engineering and several reusable patterns, but the current runtime surface is **not stable enough to use wholesale as the Sales Engine chassis**.

The correct path is the already approved architecture: preserve Industrial Core and recovered IP, then build `integration/sales_engine_v1/` as a new hardened runtime with strict provenance, transactional persistence, explicit state transitions, and a founder approval boundary that existing publishing code cannot bypass.

**Sales Engine implementation authorization should proceed only under TDD and with the stop-ship components isolated, not imported wholesale.**

This audit does not claim current repository tests pass. It does not claim the historical Sales Hunter/Houston runtime is recovered. It does not claim the entire unrelated `wakecodex` monorepo is production-ready. Those statements would be theater.
