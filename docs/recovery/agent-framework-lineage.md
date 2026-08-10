# Agent Framework / Houston Runtime Lineage

**Purpose:** preserve the discovered execution lineage without choosing a canonical generation by guess.

## What the evidence supports

### Generation 1 — `Wake/agent-framework`

An April 2026 session bootstrap describes a real Agent Forge framework under:

```text
Wake/agent-framework/
```

It explicitly lists:

```text
profiles/
EXECUTION_CONTRACT
agent_builder.py
```

and records `agent_builder.py` commands:

```text
list
render
export
list-tiers
render-tier
```

A separate April master report resolves that relative path to:

```text
C:\Users\justi\Downloads\Wake\Wake\agent-framework\
C:\Users\justi\Downloads\Wake\Wake\agent-framework\profiles\
C:\Users\justi\Downloads\Wake\Wake\agent-framework\tools\agent_builder.py
```

The same report describes the local agent-framework as separate from the then-live OneDrive `wakecodex` system. It states that agent JSON profiles were local and remote access was an unresolved distribution problem at that time.

The QRA Barracks / Agent Upgrades sources independently record the original Sales Hunter profile storage location as:

```text
C:\Users\justi\Downloads\Wake\Wake\agent-framework\profiles\
```

and name `agent_builder.py` as a deployment/render path.

### Consolidation snapshot — Desktop `AGENT INVENTORY`

`MASTER_AGENT_INVENTORY.md`, built April 21, records:

```text
C:\Users\justi\Desktop\AGENT INVENTORY
```

The document explicitly says the inventory contains **copies** and that originals were not moved or modified.

For the sales chain it names:

```text
Tier 1: sales_hunter_super
Tier 3: sales_hunter.profile.json
```

It also records the Super-agent support assets:

```text
qra_super_roster.json            # canonical registry
activation_manifest.json         # scenario router
profile_upgrade_map.json         # overlay map
upgraded-profiles/*.super.profile.json  # drop-in upgraded files
qra-max-guardrails.mdc
qra-super-agent-orchestrator/SKILL.md
START_HERE.md
work-the-road-playbook.md
Agent upgrades.txt
```

Its notes say:

- Super Agents are the productization tier sold/licensed.
- Base profiles are the canonical source.
- Super versions are non-destructive overlays.
- All 49 listed agents/skills were copied into the tier folders.

This is stronger than a generic roster reference: it is direct inventory evidence that a local recoverable Sales Hunter base profile and productized Super overlay set existed in the Desktop inventory. It still does not substitute for the actual profile bytes or machine verification.

### Generation 2 — Desktop Houston

`WAKE_AGENT_PATHS.md` (last updated 2026-04-26) records:

```text
C:\Users\justi\Desktop\Houston\
```

with Houston components:

```text
NYX\
AETHER\
LOOM\
RUNE\
ECHO\
WAKE_OPERATOR\
```

and explicit system files:

```text
C:\Users\justi\Desktop\Houston\WAKE_OPERATOR\wake_a2a_protocol_v1.py
C:\Users\justi\Desktop\Houston\HOUSTON_TEAM_MANIFEST.md
```

### Generation 3 — WAKE_DOCS Houston

`.py we need to learn` records a later-looking runtime root:

```text
C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\
```

with:

```text
vanguard_agent_roster.py
deploy_vanguard.py
WAKE_OPERATOR\wake_operator_v2.py
smoke_test.py
```

The document says:

- `vanguard_agent_roster.py` contains 85 Python agent profiles.
- `deploy_vanguard.py` parses `--agent_id` and `--task` and imports the Python roster.
- `wake_operator_v2.py` is a CrewAI base engine with Positronic checks, SEP-1686 persistent memory, and three-tier gear shifting.
- `smoke_test.py` validates paths/imports.

Current `wakecodex` launcher-generation code also targets `deploy_vanguard.py --agent_id ... --task ...`, which independently supports this invocation contract.

### Generation 4 — Current dashboard Houston root

Current `wakecodex` dashboard source defaults to:

```text
C:/Users/justi/Documents/WAKE_HQ/02_SYSTEMS/HOUSTON/Houston
```

It scans Houston JSON files and classifies `source=houston` as a `real-worker` source. The captured roster snapshot reports WAKE Operator as Houston-backed, deployable, active, and `real-worker`.

The current dashboard source also recursively scans the Agent Inventory and gives stronger rank to paths containing `upgraded-profiles`, `_super`, or `.super.` than ordinary inventory entries. This means the historical Super-profile directory is directly relevant to how the modern dashboard selects profile variants.

## Sales Hunter lineage

Evidence now supports the following chain without inventing missing links:

```text
Sales Hunter doctrine
  -> original local agent-framework/profiles generation
  -> Desktop AGENT INVENTORY copy of sales_hunter.profile.json
  -> non-destructive Sales Hunter Super overlay/productization tier
  -> activation/scenario-router assets
  -> later Houston / WAKE Operator runtime generations
  -> current wakecodex inventory references
  -> current dashboard placeholder/non-deployable state in the captured snapshot
```

Specific evidence:

- QRA Barracks defines `SALES HUNTER` role, directive, rules, handshake, and original profile root.
- `MASTER_AGENT_INVENTORY.md` explicitly names `sales_hunter.profile.json` and `sales_hunter_super`, identifies the Super tier as non-destructive overlays, and lists the canonical Super registry/router/upgrade assets.
- Current `wakecodex` inventory identifies `sales_hunter.profile.json` as having come from `Agent_Roster.zip/Agent Roster1/` and describes its use as pipeline/outreach execution.
- `agent_backstories.json.docx` explicitly defines `sales_hunter_super` as an `EXECUTION_LAYER` agent, archetype `The Pathbreaker`, with `precision_strike` voice and its own signature line.
- Work The Road directs a Day-6 targeted campaign using Sales Hunter Super.
- Current dashboard snapshot does not expose either Hunter as a runnable worker; both are inventory placeholders in that captured state.

## Important distinction

The current evidence does **not** prove that the original Sales Hunter profile has been deleted or lost. It now supports a stronger statement:

1. the original framework/profile source was historically local;
2. an April Desktop inventory explicitly says copied agent files existed and names the base Hunter plus Super overlay machinery;
3. current Drive/Library search has not exposed the actual profile bytes as a standalone retrievable file;
4. current `wakecodex` contains references/derived inventory but not a proven Hunter execution binding; and
5. the Lenovo must be searched across the original agent-framework, Desktop AGENT INVENTORY, and Houston generations before any new implementation is justified.

## Lenovo recovery priority order

When the Lenovo is reachable, inspect in this order without modifying anything:

```text
1. C:\Users\justi\Desktop\AGENT INVENTORY\
2. C:\Users\justi\Downloads\Wake\Wake\agent-framework\
3. C:\Users\justi\Desktop\Houston\
4. C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\
5. C:\Users\justi\Documents\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\
6. C:\Users\justi\OneDrive\Documents\wakecodex\
```

Desktop AGENT INVENTORY moves to first priority because the recovered master inventory explicitly states it contains copies of all listed agents/skills and the Super overlay support set.

Priority filenames / IDs:

```text
sales_hunter.profile.json
sales_hunter_super*
*.super.profile.json
qra_super_roster.json
activation_manifest.json
profile_upgrade_map.json
qra-super-agent-orchestrator*
agent_builder.py
EXECUTION_CONTRACT*
vanguard_agent_roster.py
deploy_vanguard.py
wake_operator_v2.py
wake_a2a_protocol_v1.py
HOUSTON_TEAM_MANIFEST.md
smoke_test.py
Agent_Roster.zip
```

Hash every match before deciding lineage or canonical status.
