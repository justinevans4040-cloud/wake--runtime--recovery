# Unresolved Recovery Items

These items remain open until direct source recovery or machine execution resolves them. No item is closed by inference.

## U-001 — Houston root lineage / path conflict

**Status:** BLOCKED — Lenovo machine verification required.

Three distinct Houston roots are now supported by source evidence from different points in the system's history:

### A. Earlier path reference — `WAKE_AGENT_PATHS.md` (last updated 2026-04-26)

```text
C:\Users\justi\Desktop\Houston\
```

This source also identifies:

```text
C:\Users\justi\Desktop\Houston\WAKE_OPERATOR\wake_a2a_protocol_v1.py
C:\Users\justi\Desktop\Houston\HOUSTON_TEAM_MANIFEST.md
```

### B. Later Python runtime inventory — `.py we need to learn`

```text
C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston
```

Files explicitly recorded there:

```text
vanguard_agent_roster.py
deploy_vanguard.py
WAKE_OPERATOR\wake_operator_v2.py
smoke_test.py
```

### C. Current dashboard default — `apps/wake-dashboard/service/server.mjs`

```text
C:/Users/justi/Documents/WAKE_HQ/02_SYSTEMS/HOUSTON/Houston
```

**Do not choose, move, copy, rename, or rewrite any of these roots by inference.** When `justinlenovo` is reachable, check all three exact roots, inventory matching filenames, and record file hashes before any integration decision. Multiple roots may represent legitimate generations rather than one incorrect path.

## U-002 — Sales Hunter executable binding

**Status:** OPEN.

`Sales Hunter` and `Sales Hunter Super` are documented in the current roster/inventory, but the inspected current dashboard snapshot exposes them as inventory placeholders rather than deployable workers. Determine whether either agent exists in the historical Python roster, original `agent-framework/profiles`, `AGENT INVENTORY`, or another recovered source under the same ID or an explicit alias before creating a new implementation.

## U-003 — Full immutable GitHub recovery copies

**Status:** IN PROGRESS.

Still to preserve as complete source copies from the pinned `wakecodex` ref:

```text
docs/agent_inventory.md
docs/antigravity/agent_roster_overview.md
docs/antigravity/vanguard_agent_roster.snapshot.json
apps/wake-dashboard/service/server.mjs
src/wake_automation/commands/main.py
tests/test_forge_service.py
```

These files have been inspected where noted, but inspection snippets are not a substitute for immutable recovery copies.

## U-004 — Houston runtime source recovery

**Status:** OPEN.

Drive evidence proves documented paths and intended roles for `vanguard_agent_roster.py`, `deploy_vanguard.py`, `wake_operator_v2.py`, `smoke_test.py`, `wake_a2a_protocol_v1.py`, and `HOUSTON_TEAM_MANIFEST.md`; the actual source bytes for those runtime files have not yet all been recovered into this repository. Search Drive and later all three Lenovo roots before rebuilding anything.
