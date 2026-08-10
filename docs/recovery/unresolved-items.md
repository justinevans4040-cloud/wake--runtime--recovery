# Unresolved Recovery Items

These items remain open until direct source recovery or machine execution resolves them. No item is closed by inference.

## U-001 — Houston root path conflict

**Status:** BLOCKED — Lenovo machine verification required.

Current `apps/wake-dashboard/service/server.mjs` defaults `HOUSTON_ROOT` to:

```text
C:/Users/justi/Documents/WAKE_HQ/02_SYSTEMS/HOUSTON/Houston
```

Google Drive document `.py we need to learn` records the historical runtime files under:

```text
C:\Users\justi\WAKE_DOCS\Documentation\WAKE_HQ\02_SYSTEMS\HOUSTON\Houston
```

Files explicitly recorded at the historical path:

```text
vanguard_agent_roster.py
deploy_vanguard.py
WAKE_OPERATOR\wake_operator_v2.py
smoke_test.py
```

**Do not resolve by changing either path yet.** When `justinlenovo` is reachable, check both exact roots and record file hashes before any move, copy, or configuration change.

## U-002 — Sales Hunter executable binding

**Status:** OPEN.

`Sales Hunter` and `Sales Hunter Super` are documented in the current roster/inventory, but the inspected current dashboard snapshot exposes them as inventory placeholders rather than deployable workers. Determine whether either agent exists in the historical Python roster under the same ID, an alias, or a separate profile before creating a new implementation.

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

The Drive inventory proves documented paths and intended roles for `vanguard_agent_roster.py`, `deploy_vanguard.py`, `wake_operator_v2.py`, and `smoke_test.py`; the actual source bytes have not yet been recovered into this repository. Search Drive/local sources before rebuilding anything.
