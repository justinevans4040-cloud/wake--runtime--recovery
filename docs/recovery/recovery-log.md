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
- Initial artifact registry contained zero artifact records and therefore zero unresolved `source_id` references.

### GitHub sales/runtime evidence batch 1
Recovered immutable copies from `justinevans4040-cloud/wakecodex@97b107389fca1f0f9886aa66e76774c41d18991e`:

- `deploy_directives.py`
- `docs/WAKE_FORGE.md`
- `agent_packs/wake_operator_runtime/manifest.json`
- `agent_packs/lead_intake_followup_cluster/manifest.json`
- `agent_packs/marketing_cluster/manifest.json`
- `scripts/antigravity/generate_wired_launchers.py`

Key classification results:

- `deploy_directives.py` is `CONFIG_ONLY`: it mutates manifest status/objective/directive fields and prints success language but does not invoke an agent runtime.
- WAKE Forge documentation defines pack authoring/validation and documents `forge-init`, `forge-validate`, and `forge-list`; no general pack/agent run command was found in the inspected CLI source.
- WAKE Operator, Lead Intake, and Marketing manifests remain configuration evidence; REVIEW/human-approval declarations are preserved.
- The launcher generator explicitly generates BAT files that call `deploy_vanguard.py --agent_id ... --task ...`, establishing an intended historical Houston execution path that still requires source/machine verification.
- Current roster snapshot inspection reports WAKE Operator as Houston-backed `real-worker`, while Sales Hunter, Sales Hunter Super, and Founder Opportunity Radar are inventory placeholders and are not exposed as deployable active workers in that snapshot.
- Current dashboard source inspection shows Houston/lease-registry entries classified as real workers, Forge/operator/workflow entries as assisted, and remaining entries as placeholders. Its selected-agent execution surface is profile-driven model chat, not yet proven independent multi-agent orchestration.

Created structured evidence index:

- `evidence/inventory/wakecodex-sales-runtime-index.json` — commit `216315653fe9acc5d08f3b150678ea972f40a80a`.

### Google Drive Houston evidence batch 1
Recovered text export:

- `recovered/google-drive/.py we need to learn.txt` — commit `ae84e72d292ed5166f6a96a930addacdd889ea6b`.

The document records the historical Houston root under `C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston` and identifies:

- `vanguard_agent_roster.py` — native Python roster containing 85 agent profiles.
- `deploy_vanguard.py` — CLI orchestrator parsing `--agent_id` and `--task` and importing Python roster profiles.
- `WAKE_OPERATOR\wake_operator_v2.py` — CrewAI base engine with Positronic checks, SEP-1686 persistent memory, and three-tier gear shifting.
- `smoke_test.py` — path/import validation script.
- `C:\Users\justi\Desktop\WAKE_Launchers\` — 14 BAT launchers.

This conflicts with the current dashboard default Houston root `C:/Users/justi/Documents/WAKE_HQ/02_SYSTEMS/HOUSTON/Houston`; the discrepancy is recorded in `docs/recovery/unresolved-items.md` and remains blocked on direct Lenovo verification.

### Current boundary
No runtime repair, rename, path move, outbound action, or new Sales Hunter implementation has been performed. The recovery remains evidence-first.
