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

## Sales Hunter lineage

Evidence now supports the following chain without inventing missing links:

```text
Sales Hunter doctrine
  -> original local agent-framework/profiles generation
  -> later Sales Hunter Super execution-layer/persona generation
  -> current wakecodex inventory references
  -> current dashboard placeholder/non-deployable state
```

Specific evidence:

- QRA Barracks defines `SALES HUNTER` role, directive, rules, handshake, and original profile root.
- Current `wakecodex` inventory identifies `sales_hunter.profile.json` as having come from `Agent_Roster.zip/Agent Roster1/` and describes its use as pipeline/outreach execution.
- `agent_backstories.json.docx` explicitly defines `sales_hunter_super` as an `EXECUTION_LAYER` agent, archetype `The Pathbreaker`, with `precision_strike` voice and its own signature line.
- Work The Road directs a Day-6 targeted campaign using Sales Hunter Super.
- Current dashboard snapshot does not expose either Hunter as a runnable worker; both are inventory placeholders.

## Important distinction

The current evidence does **not** prove that the original Sales Hunter profile has been deleted or lost. It proves that:

1. the source was historically local;
2. current Drive search has not produced the actual profile JSON;
3. current `wakecodex` contains references/derived inventory but not a proven execution binding; and
4. the Lenovo must be searched across the local agent-framework and all Houston generations before any new implementation is justified.

## Lenovo recovery priority order

When the Lenovo is reachable, inspect in this order without modifying anything:

```text
1. C:\Users\justi\Downloads\Wake\Wake\agent-framework\
2. C:\Users\justi\Desktop\AGENT INVENTORY\
3. C:\Users\justi\Desktop\Houston\
4. C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\
5. C:\Users\justi\Documents\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston\
6. C:\Users\justi\OneDrive\Documents\wakecodex\
```

Priority filenames / IDs:

```text
sales_hunter.profile.json
sales_hunter_super*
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
