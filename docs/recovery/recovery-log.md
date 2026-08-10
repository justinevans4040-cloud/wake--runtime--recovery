# WAKE Runtime Recovery Log

Chronological evidence log for the WAKE runtime and sales-agent recovery effort. Status changes are recorded only when supported by inspected source or execution evidence.

## 2026-08-10

### Repository initialization
- Private recovery repository verified before sensitive recovery work.
- Repository design committed at `cc72ece492fadd585634a550adeb92d88b93cc0a`.
- Sales runtime recovery baseline plan is present under `docs/superpowers/plans/2026-08-10-sales-runtime-recovery-baseline.md`.

### Provenance registry initialization
- Added `provenance/sources.yaml` — commit `53ae6891afe892e7dcdd463c8e436b2fa791d32c`.
- Added `provenance/artifacts.yaml` — commit `0a9860f3cbf2ed31c88d5a4fffe823a808ee5ffe`.
- Added `docs/recovery/source-map.md` — commit `a11daa719d8c59ea45f05fefc140295d5957bb06`.
- Initial artifact registry contains zero artifact records and therefore zero unresolved `source_id` references.

### Next recovery batch
- Recover the exact current `wakecodex` sales/runtime evidence set at the recorded source ref.
- No source repairs or runtime changes are authorized in this batch.
