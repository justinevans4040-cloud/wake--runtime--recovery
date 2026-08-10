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

### Sales doctrine / field-use recovery
Recovered:

- `recovered/google-drive/work-the-road-playbook.md` — Day 6 explicitly calls for a targeted campaign using Sales Hunter Super and tracking response quality / lead-stage velocity.
- `recovered/google-drive/Copy of QRA_BARRACKS_UPGRADED.md.txt` — Sales Hunter role, prime directive, operating rules, handshake, original profile-root reference, and historical `agent_builder.py` deployment note.
- `recovered/google-drive/agent_backstories.json.docx.txt` — `sales_hunter_super` identified as an execution-layer persona (`The Pathbreaker`, `precision_strike`). This source is persona-overlay documentation and is not valid runtime JSON as written.
- `recovered/google-drive/offer_blueprints.md` — existing Forge Starter / Pro / Enterprise commercial architecture.
- `recovered/google-drive/customer_persona_loadouts.json.docx.txt` — existing Solo Founder Operator loadout already specifies Sales Hunter Super, Founder Opportunity Radar, and the pipeline accelerator.

### Runtime lineage expansion
A broad `Houston` / `agent_builder` search established additional historical generations instead of one single path:

1. `C:\Users\justi\Downloads\Wake\Wake\agent-framework\` — original profile framework / `tools\agent_builder.py` generation.
2. `C:\Users\justi\Desktop\Houston\` — earlier Houston WLM team reference.
3. `C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\` — later Python roster / deploy_vanguard generation.
4. `C:\Users\justi\Documents\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston` — current dashboard default Houston root.

The OneDrive `wakecodex` root is also included in later machine comparison because historical documentation explicitly says it was separate from the local `agent-framework`.

Created:

- `docs/recovery/agent-framework-lineage.md` — initial commit `5804ac7192585fe101301ee185207093066dc565`.
- Updated `docs/recovery/unresolved-items.md` to prevent any path from being selected by guess.
- `docs/testing/lenovo-verification-runbook.md` — initial commit `c7364bb626cbea93dfd3b21eeb23806f6492a34e`; read-only six-root inventory/hashing plan for the Lenovo.

### Forge service evidence
Recovered:

- `recovered/github/wakecodex/src/wake_automation/services/forge_service.py` — source SHA `a361d4121976577d7e54394f25213bd36596d571`.
- `recovered/github/wakecodex/tests/test_forge_service.py` — source SHA `61eedeb24d203fb63dc9cbc3caf6332352880fd5`.

These show/test Forge pack scaffolding, manifest validation, and pack listing. They do not test agent execution.

### Sales execution baseline
Created:

- `docs/architecture/sales-chain.md` — evidence-backed chain from founder mission through WAKE Operator, Marketing, Sales Hunter, Lead Intake, Comms/QC, Metrics, and Founder Opportunity Radar.
- `docs/testing/verification-matrix.md` — explicit PASS/FAIL/BLOCKED/NOT TESTED execution-state matrix.
- `docs/testing/field-test-plan.md` — first controlled dogfood test based on the pre-existing Forge Starter offer, Solo Founder Operator loadout, Sales Hunter 20-fit-lead/3-message/disqualification drill, and Work The Road metrics.

### ChatGPT Library master inventory recovery
Recovered:

- `recovered/chatgpt-library/MASTER_AGENT_INVENTORY.md` — commit `d6f0f144dfaf0752a6064ddcee8431d0d491bf11`.

This April 21 inventory materially strengthens the recovery case:

- It says the Desktop `AGENT INVENTORY` consists of copies and that originals were not moved or modified.
- It explicitly names `sales_hunter.profile.json` as the base Sales Hunter file.
- It explicitly names `sales_hunter_super` in the productized Super tier.
- It lists `qra_super_roster.json`, `activation_manifest.json`, `profile_upgrade_map.json`, and `upgraded-profiles/*.super.profile.json` as the supporting registry/router/overlay/drop-in profile assets.
- It states that Super agents are the productization tier, base profiles are canonical source, and Super versions are non-destructive overlays.
- It states all 49 listed agents/skills were copied into the tier folders.

The lineage document was updated at commit `8aa4a554c400a5c3a73fd4f29080588b6fd638cc`. The Lenovo runbook was tightened at commit `f641db00d2b1de2645be977c132bce1a79ec3dfa` to search for the exact Super registry/router/overlay assets as well as the base Hunter.

### Current decision
The smallest missing bridge remains **Sales Hunter / Sales Hunter Super -> verified existing Agent Framework or Houston invocation path**. The evidence now strongly favors **recover/reconnect**, not rebuild: the Desktop master inventory explicitly records the base Hunter profile and drop-in Super overlay machinery as locally copied assets.

### Current boundary
No runtime repair, rename, path move, outbound action, package install, or new Sales Hunter implementation has been performed. The first live campaign remains REVIEW/founder-approved.
