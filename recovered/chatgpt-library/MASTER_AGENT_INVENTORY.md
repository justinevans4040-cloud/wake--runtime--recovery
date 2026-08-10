# MASTER AGENT INVENTORY

Built for: **Justin Evans**
Location: `C:\Users\justi\Desktop\AGENT INVENTORY`
Built: Tuesday, April 21, 2026
Source scan: `C:\Users\justi\.cursor\`, `C:\Users\justi\.codex\`, `C:\Users\justi\OneDrive\Desktop\`, `C:\Users\justi\OneDrive\Documents\wakecodex\`

Everything below is a **copy**. Originals were not moved or modified. Files are sorted from strongest/most-skilled (Tier 0) down to utility scaffolding (Tier 6).

---

## TIER 0 — MS VALE (APEX / PROPRIETARY)

> Your private executive operator. Owner-only distribution. Proprietary core prompt. Never ship externally.

| # | Agent | File | Role |
|---|-------|------|------|
| 1 | **Miss Val Core** | `val_core.profile.json` | Executive operator for Justin — turns chaos into completed outcomes. Direct, strategic, action-first, no-fluff. Maintains top objective + top 3 priorities + Now/Next/Blockers. |

**Supporting assets bundled in this tier:**
- `VAL_ACCESS_POLICY.txt` — access rules for Miss Val
- `FORGE_FACTOR_VAULT_TIER.txt` — vault policy for encrypting the core prompt
- `CURSOR_SESSION_BOOTSTRAP.txt` — session bootstrap for Val
- `WAKE_Project_Overview_April_2026.txt` — founder project overview
- `miss-vale-mobile-mockup.html` — mobile UI mockup
- `miss-vale-preflight.ps1`, `miss-vale-voice-assistant.ps1`, `miss-vale-wake-listener.ps1`, `wake-miss-vale.ps1` — runtime scripts
- `Ms Vale Voice Assistant.lnk`, `!!! CLICK THIS - MS VALE.lnk` — launchers

---

## TIER 1 — QRA SUPER AGENTS (MAXED / GUARDRAIL MAX)

> 10 productized, break-glass-ready super agents. Guardrail tier = MAX. Founder Opportunity Mode = ALWAYS ON. Non-destructive overlays on the base profiles.

| # | Agent ID | Display Name | Role |
|---|----------|--------------|------|
| 1 | `qra_sentinel_super` | **QRA Sentinel Super** | Guardrail & incident prevention authority. Prevents irreversible mistakes without killing speed. |
| 2 | `loop_captain_super` | **Loop Captain Super** | Multi-agent command & handoff control. Single source of truth, zero-drop handoffs. |
| 3 | `ops_commander_super` | **Ops Commander Super** | Operational throughput & delivery. Converts objectives into timestamped, evidence-proven outcomes. |
| 4 | `sales_hunter_super` | **Sales Hunter Super** | Pipeline creation & high-value close motion. High-signal outreach, pipeline velocity, deal stage precision. |
| 5 | `qra_context_super` | **QRA Context Super** | Prompt, memory, and retrieval stabilization. Kills hallucination-class failures with bounded context + regression tests. |
| 6 | `qra_governance_super` | **QRA Governance Super** | Policy, approval, and risk gate operator. Fast exceptions with audit trail. |
| 7 | `qra_audit_super` | **QRA Audit Super** | Forensic evidence & compliance packets. Regulator-ready exports, chain of custody. |
| 8 | `qra_ethics_liaison_super` | **QRA Ethics Liaison Super** | Stakeholder impact & trust narrative discipline. Harm hypothesis grid, claim safety filter. |
| 9 | `exec_proxy_super` | **Executive Proxy Super** | Bounded executive prioritization & order issuance. Authority boundary lock, traceable proxy orders. |
| 10 | `founder_opportunity_radar` | **Founder Opportunity Radar** | Continuous scaling opportunity detection. Packages repeatable growth moves from live ops. |

**Supporting assets:** `qra_super_roster.json` (canonical registry), `activation_manifest.json` (scenario router), `profile_upgrade_map.json` (overlay map), `upgraded-profiles/*.super.profile.json` (drop-in upgraded files), `qra-max-guardrails.mdc` (Cursor rule), `qra-super-agent-orchestrator/SKILL.md` (Cursor skill), `START_HERE.md`, `work-the-road-playbook.md`, `Agent upgrades.txt` (QRA Barracks definitions).

---

## TIER 2 — QRA BASE PROFILES (PRE-SUPER)

> The same roles as Tier 1, but without the Super overlay. Useful as the clean base when you want to re-apply a different guardrail mode.

| # | Agent | File |
|---|-------|------|
| 1 | **Ops Commander** | `ops_commander.profile.json` |
| 2 | **QRA Audit** | `qra_emerge_audit.profile.json` |
| 3 | **QRA Context** | `qra_emerge_context.profile.json` |
| 4 | **QRA Ethics Liaison** | `qra_emerge_ethics_liaison.profile.json` |
| 5 | **QRA Governance** | `qra_emerge_governance.profile.json` |

Also includes: `README_DESKTOP.md`.

---

## TIER 3 — CLUSTER CORE + SPECIALISTS (AGENT ROSTER)

> The rest of the operational roster from `Agent Roster1`. Cluster Core handles the production line; QRA specialists cover niche verticals.

### Cluster Core (the always-on production team)
| # | Agent | File |
|---|-------|------|
| 1 | **Cluster Core Loop Captain** | `cluster_core_loop_captain.profile.json` |
| 2 | **Cluster Core Ship Lead** | `cluster_core_ship_lead.profile.json` |
| 3 | **Cluster Core QC Sentinel** | `cluster_core_qc_sentinel.profile.json` |
| 4 | **Cluster Core Intake Sort** | `cluster_core_intake_sort.profile.json` |
| 5 | **Cluster Core Comms** | `cluster_core_comms.profile.json` |
| 6 | **Cluster Core Metrics** | `cluster_core_metrics.profile.json` |
| 7 | **Cluster Pinch Domain Slot** | `cluster_pinch_domain_slot.profile.json` (interchangeable specialist — Legal, Finance, Creative, SRE, Sales Research) |

### QRA Specialists (break-glass rapid-response)
| # | Agent | File |
|---|-------|------|
| 8 | **QRA Sentinel** (base) | `qra_sentinel.profile.json` |
| 9 | **QRA Triage** | `qra_triage.profile.json` |
| 10 | **QRA Route Controller** | `qra_route_controller.profile.json` |
| 11 | **QRA Recovery Driver** | `qra_recovery_driver.profile.json` |
| 12 | **QRA Signal Watch** | `qra_signal_watch.profile.json` |
| 13 | **QRA Comms Runner** | `qra_comms_runner.profile.json` |

### QRA Emerge (domain emergence)
| # | Agent | File |
|---|-------|------|
| 14 | **QRA Emerge - AI SecOps** | `qra_emerge_ai_secops.profile.json` |
| 15 | **QRA Emerge - Data Curator** | `qra_emerge_data_curator.profile.json` |
| 16 | **QRA Emerge - Eval QA** | `qra_emerge_eval_qa.profile.json` |
| 17 | **QRA Emerge - MLOps Data** | `qra_emerge_mlops_data.profile.json` |
| 18 | **QRA Emerge - Orchestration** | `qra_emerge_orchestration.profile.json` |
| 19 | **QRA Emerge - Workflow Design** | `qra_emerge_workflow_design.profile.json` |

### Sales
| # | Agent | File |
|---|-------|------|
| 20 | **Sales Hunter** (base) | `sales_hunter.profile.json` |

---

## TIER 4 — CURSOR + CODEX SKILLS (MINI-AGENTS)

> Installed agent-skills you actually use inside Cursor and Codex. Each SKILL.md is a narrow-purpose agent.

### Cursor Skills (11)
| # | Skill | Purpose |
|---|-------|---------|
| 1 | `babysit` | Keep a PR merge-ready — triage comments, resolve conflicts, fix CI in a loop |
| 2 | `canvas` | Produce rich live React-app canvases for analytical artifacts |
| 3 | `create-hook` | Author `hooks.json` and hook scripts for agent events |
| 4 | `create-rule` | Author `.cursor/rules/*.mdc` rule files |
| 5 | `create-skill` | Author new Agent Skills (SKILL.md) |
| 6 | `create-subagent` | Create Cursor subagents |
| 7 | `migrate-to-skills` | Migrate existing prompts/rules into the Skills format |
| 8 | `shell` | Shell-command execution guidance |
| 9 | `statusline` | Configure CLI status line |
| 10 | `update-cli-config` | Edit CLI config |
| 11 | `update-cursor-settings` | Modify Cursor / VSCode settings.json |

### Codex Skills (2)
| # | Skill | Purpose |
|---|-------|---------|
| 12 | `slides` | Create, edit, render, export editable `.pptx` decks |
| 13 | `spreadsheets` | Create / modify / analyze `.xlsx`, `.csv`, `.tsv` with formulas and charts |

---

## TIER 5 — FORGE PERSONAS & PRODUCT PACKS

> Not individual agents — the **productization layer** that turns the agents above into saleable packages, personas, and go-to-market assets.

Key files:
- `agent_backstories.json` — persona layers for each super agent
- `modular_attribute_catalog.json` — attributes (tone, aggressiveness, creativity, compliance) with value scores
- `customer_persona_loadouts.json` — prebuilt bundles by buyer type
- `agent_config_template.json` — app-ready template for custom builds
- `offer_blueprints.md` — sellable packages and pricing ladders
- `forgefront_ai_offer_stack.json` — LinkedIn lead-to-offer ladder
- `forge_visual_system.json`, `forge_theme_tokens.css`, `reference_style_manifest.json` — visual system
- `front_system_modules.json`, `interactive_v2_forge_overlay.css`, `interactive_v2_upgrade_steps.md`, `interactive_source_manifest.json` — frontend modules
- `linkedin_ai_business_launch.md`, `linkedin_content_bank.json`, `linkedin_20_post_pack.md`, `linkedin_30_day_schedule.csv` — GTM content
- `prompt_framework_5part.json` / `.md` — 5-part prompt spec
- `graphics_prompt_library.md`, `brand_scene_recipes.json` — asset generation prompts

---

## TIER 6 — LAUNCHERS, SCRIPTS, TOOLING

> Infrastructure that runs or invokes the agents above. Not agents themselves, but essential to operating them.

- **WAKE Command Center** — `.bat`, `.lnk`, `.html`, `.py`, `.ps1`, copy-paste prompt payloads
- **Agent_Forge** — `app.py` + `templates/index.html` (the forge builder)
- **WAKE Launchers** — shortcuts (Ms Vale, Start Everything, Brief Now, AI Stack, Router Log, Review, Queue & Send)
- **WAKE Scripts** — `.bat` scripts (backup, logon autostart, open log, settings, folder, run in window, start/stop background)
- **WAKE Docs** — cheat sheets, Jarvis setup, Netlify fix, one-sheet, agent core HTML, command console, instructions

---

## FULL RANKED LIST (STRONGEST → WEAKEST, 49 AGENTS/SKILLS)

### Tier 0 (1)
1. Miss Val Core

### Tier 1 — QRA Super Agents (10)
2. QRA Sentinel Super
3. Loop Captain Super
4. Ops Commander Super
5. Executive Proxy Super
6. QRA Governance Super
7. QRA Audit Super
8. QRA Context Super
9. QRA Ethics Liaison Super
10. Sales Hunter Super
11. Founder Opportunity Radar

### Tier 2 — QRA Base Profiles (5)
12. Ops Commander (base)
13. QRA Governance (base)
14. QRA Audit (base)
15. QRA Context (base)
16. QRA Ethics Liaison (base)

### Tier 3 — Cluster Core + Specialists (20)
17. Cluster Core Loop Captain
18. Cluster Core Ship Lead
19. Cluster Core QC Sentinel
20. Cluster Core Intake Sort
21. Cluster Core Comms
22. Cluster Core Metrics
23. Cluster Pinch Domain Slot
24. QRA Sentinel (base)
25. QRA Triage
26. QRA Route Controller
27. QRA Recovery Driver
28. QRA Signal Watch
29. QRA Comms Runner
30. QRA Emerge - Orchestration
31. QRA Emerge - Workflow Design
32. QRA Emerge - AI SecOps
33. QRA Emerge - Eval QA
34. QRA Emerge - MLOps Data
35. QRA Emerge - Data Curator
36. Sales Hunter (base)

### Tier 4 — Cursor + Codex Skills (13)
37. Cursor: babysit
38. Cursor: canvas
39. Cursor: create-subagent
40. Cursor: create-skill
41. Cursor: create-rule
42. Cursor: create-hook
43. Cursor: migrate-to-skills
44. Cursor: shell
45. Cursor: update-cursor-settings
46. Cursor: update-cli-config
47. Cursor: statusline
48. Codex: slides
49. Codex: spreadsheets

---

## NOTES

- **Tier 0 is owner-only.** Never export `val_core.profile.json` or the referenced `VAL_GODMODE_PROMPT.txt` outside your vault.
- **Super Agents (Tier 1)** are the productization tier — they are the ones you sell / license.
- **Base Profiles (Tier 2)** are the canonical source; Super versions are non-destructive overlays.
- **Cluster Core (Tier 3)** is your daily production team. `cluster_pinch_domain_slot` is the interchangeable slot for domain specialists.
- **Skills (Tier 4)** are already installed and auto-loaded by Cursor/Codex — these are referenced by absolute path, not copied on disk; the copies here are reference snapshots.
- The **MISSVALE.txt** file found in the original roster is empty (0 bytes) — not a valid agent file, so it was intentionally excluded.
- All 49 agents/skills have been copied into the tier folders above. No originals moved.