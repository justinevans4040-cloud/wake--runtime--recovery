# WAKE / ForgeFront Runtime Remediation Backlog

**Date:** 2026-08-11  
**Source audit:** `docs/audits/2026-08-11-hostile-runtime-audit.md`  
**Audit source commit:** `wakecodex@541e777232fe2af0c5d5492d993dc6bc0f33ed83`  
**Status:** OPEN / STOP-SHIP for trusted automatic Sales Engine reuse

## Operating Rules

1. Do not repair blindly. Reproduce or prove each defect first.
2. For every code fix, write the failing test before the production change.
3. No capability is marked fixed until fresh execution evidence exists.
4. No external communication may leave the Sales Engine without explicit founder approval.
5. Placeholder/degraded output may never be recorded as successful completion.
6. Readiness requires an actual probe, not only populated configuration fields.
7. Sent/published/synced claims require a verifiable receipt or confirmed artifact.
8. Sales Engine state must be fail-closed and independently hardened instead of inheriting unsafe legacy semantics.

## Priority 0 — Blockers Before Sales Engine Integration

### F-01 — AEGIS physical-control API authentication
- Severity: CRITICAL
- Status: OPEN
- Current disposition: ISOLATE / DO NOT CONNECT
- Required work:
  - Add inbound authentication.
  - Restrict allowed origins instead of wildcard CORS.
  - Keep loopback binding as the safe default.
  - Add capability-scoped authorization for physical-control actions.
  - Add replay/request validation as appropriate.
  - Add negative tests proving unauthorized callers cannot operate locks, garage doors, thermostat, lights, or other mapped entities.
- Verification gate:
  - Unauthorized command rejected.
  - Authorized command accepted only for permitted capability.
  - Non-loopback deployment requires explicit secure configuration.

### F-02 — Publishing approval bypass
- Severity: CRITICAL
- Status: OPEN
- Current disposition: DO NOT REUSE LEGACY APPROVAL SEMANTICS
- Required work:
  - Remove any scheduling behavior that automatically changes pending work to approved.
  - Remove or prohibit pending-send/stage overrides for the Sales Engine path.
  - Build a fail-closed approval state machine.
  - Record approver, approval timestamp, approved content hash/version, and outbound target.
  - Invalidate approval if outbound content changes after approval.
- Verification gate:
  - Pending/rejected/unapproved items cannot stage or send.
  - Scheduling cannot imply approval.
  - Modified-after-approval content cannot send without reapproval.

### F-03 — WAKE Dashboard local API authentication and authorization
- Severity: CRITICAL/HIGH
- Status: OPEN
- Current disposition: DO NOT CONNECT SALES ENGINE WRITES
- Required work:
  - Add inbound authentication.
  - Replace wildcard CORS with explicit origins.
  - Add capability-scoped authorization for mutation/execution routes.
  - Add request body-size limits.
  - Separate read-only status routes from mutation routes.
  - Protect agent activation, publishing mutations, workflow execution, pack persistence/deletion, local file opening, and similar operations.
- Verification gate:
  - Unauthorized caller receives no mutation capability.
  - Route-specific permission tests exist.
  - Oversized request bodies are rejected.

### F-04 — Placeholder transcription marked completed
- Severity: HIGH
- Status: OPEN
- Current disposition: PROHIBITED PATTERN
- Required work:
  - Replace placeholder-success state with `blocked`, `degraded`, or `failed`.
  - Prevent downstream analysis/clips/metadata/content generation from treating placeholder transcript text as source evidence.
  - Persist the missing dependency/error reason.
- Verification gate:
  - Missing Whisper/faster-whisper never produces a completed transcription state.
  - Downstream stages do not run from placeholder text.

### F-05 — Sync false-success path
- Severity: HIGH
- Status: OPEN
- Current disposition: DO NOT REUSE UNTIL FIXED
- Required work:
  - Explicitly fail/retain queue item when source is missing.
  - Verify destination artifact after copy.
  - Record copy result and error evidence.
  - Add negative tests for missing file, missing directory, permission failure, partial copy, and destination failure.
- Verification gate:
  - Missing source remains retryable/failed and is never logged as synced.
  - Success requires destination verification.

### F-06 — State backend demotion and unsafe JSON persistence
- Severity: HIGH
- Status: OPEN
- Current disposition: DO NOT REUSE FOR SALES ENGINE STATE
- Required work:
  - Build a dedicated Sales Engine SQLite state layer.
  - Define schema migrations.
  - Define transaction boundaries.
  - Decide/test WAL and busy-timeout behavior.
  - Add recovery from transient SQLite errors instead of permanent process-wide demotion.
  - Replace non-atomic JSON state writes where state integrity matters.
  - Add crash/restart/concurrency tests.
- Verification gate:
  - Concurrent writers do not lose committed state.
  - Transient DB failure can recover.
  - Crash/restart preserves last committed transaction.

### F-07 — Industrial Core destructive recovery/export assurance
- Severity: HIGH
- Status: OPEN
- Current disposition: REUSE OCCO CONCEPTS ONLY
- Required work:
  - Do not claim backup success merely because browser download was initiated.
  - Add explicit export artifact verification/checksum where possible.
  - Preserve corrupt payload in quarantine before reset.
  - Surface rejected/sanitized import records instead of silently discarding them.
  - Revisit revision retention for operational recovery requirements.
- Verification gate:
  - Destructive reset cannot proceed under a false "backup confirmed" state.
  - Corrupt original data remains available for forensic recovery.

## Priority 1 — Required Hardening Before Reuse

### F-08 — Forge validator does not enforce runtime safety policy
- Severity: HIGH/MEDIUM
- Status: OPEN
- Required work:
  - Validate kill switch policy.
  - Validate human-approval requirement where required.
  - Validate enabled tools/permissions against allowed capability policy.
  - Add hostile manifests that must fail validation.
- Verification gate:
  - Structurally valid but unsafe manifests fail policy validation.

### F-09 — Drop Week generator runtime type mismatch
- Severity: HIGH/MEDIUM
- Status: OPEN
- Required work:
  - Reproduce the `str` vs `Path.read_text()` failure.
  - Add dedicated test.
  - Fix path handling without weakening type expectations.
- Verification gate:
  - Dedicated test passes with real template path input.

### F-10 — No CI proof for audited revision
- Severity: MEDIUM/HIGH
- Status: OPEN
- Required work:
  - Add CI for supported Python tests and other relevant checks.
  - Make green CI a prerequisite for integration.
  - Include syntax/static checks for JavaScript/PowerShell where supported.
- Verification gate:
  - Current revision has fresh green CI evidence.

### F-11 — Clip render failures can still complete stage
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Define explicit clip-stage success criteria.
  - If render requested, failed renders must prevent `completed` unless policy explicitly allows partial/degraded state.
- Verification gate:
  - Render failure cannot be reported as full completion.

### F-12 — Analysis numeric confidence is uncalibrated
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Rename to heuristic score or calibrate properly.
  - Remove default "strong fit" semantics for no-hit content.
  - Do not reuse this numeric meaning for lead scoring.
- Verification gate:
  - No field named confidence unless backed by a defined calibration method.

### F-13 — Ingest integrity
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Use SHA-256 for integrity/provenance-sensitive ingestion.
  - Use collision-safe IDs.
  - Validate allowed extension/type for both file and directory input.
  - Hash-verify copied archive/working artifacts.
- Verification gate:
  - Source and persisted copy hashes match.
  - Unsupported explicit single-file input is rejected.

### F-14 — Packaging declares unverified output capability
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Distinguish requested/target export specification from verified artifact state.
  - Only mark export-ready when the artifact exists and is verified.
- Verification gate:
  - Manifest cannot say produced/ready solely from configuration intent.

### F-15 — Publisher readiness is only configuration completeness
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Rename current check to configuration completeness or add real operational health checks.
  - Verify credential validity, scopes, account relationships, and reachability before reporting ready.
- Verification gate:
  - `ready=true` requires a real provider health/authentication probe.

### F-16 — Publishing kill switch defaults fail-open
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Default outbound capability to locked/off if configuration is missing or invalid.
  - Ensure Sales Engine cannot infer permission from absent config.
- Verification gate:
  - Missing kill-switch config results in outbound disabled.

### F-17 — Configuration load causes filesystem side effects before full validation
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Parse -> validate -> normalize -> create directories/resources.
  - Restrict environment expansion to intended fields.
- Verification gate:
  - Invalid configuration cannot create arbitrary configured directories before validation fails.

### F-18 — Canonical/archival source drift
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Establish canonical-source manifest.
  - Record SHA-256 provenance for recovered/archival copies.
  - Prohibit runtime imports/execution from `artifacts/`.
  - Refresh stale source/package manifests.
- Verification gate:
  - Runtime resolution selects canonical source only.
  - Duplicate lineage is hash-addressable and non-executable by default.

### F-19 — Tracked local config violates repository hygiene
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Remove tracked local configuration snapshots from canonical source where appropriate.
  - Keep templates/examples only.
  - Add secret scanning/pre-commit or CI checks.
  - Rotate any credential immediately if a future scan finds a live secret.
- Verification gate:
  - Local settings are not tracked.
  - Secret scan runs automatically.

### F-20 — Dashboard prompt hard-codes runtime capability claims
- Severity: MEDIUM
- Status: OPEN
- Required work:
  - Generate runtime capability context from measured health checks.
  - Remove hard-coded statements claiming libraries/services are installed.
- Verification gate:
  - Agent context reflects measured runtime state and cannot advertise unavailable capabilities.

## Sales Engine Build Boundary

Until the above blockers are addressed, Sales Engine V1 should follow this boundary:

`Industrial Core OCCO doctrine/config -> NEW Sales Engine state/database -> NEW scoring/Hunter/QC/approval -> future hardened outbound adapter`

Do not inherit:
- legacy queue approval shortcuts;
- placeholder-as-success semantics;
- current WAKE state fallback semantics;
- unauthenticated Dashboard mutation APIs;
- AEGIS control surfaces;
- configuration-only readiness claims.

Potentially reusable after targeted verification:
- OCCO doctrine/config concepts;
- subprocess argument-list execution pattern;
- media/path containment concepts;
- REVIEW-first pack defaults;
- selected content/asset utilities that pass new tests.

## Completion Standard

A backlog item moves from `OPEN` to `VERIFIED FIXED` only when all of the following exist:

1. failing/reproduction test or concrete evidence for the original defect;
2. minimal implementation fix;
3. targeted test passes;
4. regression suite passes;
5. hostile/negative test passes where applicable;
6. fresh execution evidence is recorded in the recovery repository;
7. relevant architecture/provenance documentation is updated.

No verbal completion claims substitute for these gates.
