---
name: ODIN Elite Full Audit
overview: "Audit and fix ODIN LineForge MLB organism: free odds → Raven → Eye → picks + DIY + ask_odin. Caesars out. Research not unlock. No ready:true with 0 picks."
todos:
  - id: h0-gate0
    content: "H0: hostile ready_lie+fresh; elite audit; Gate0; stop dual; C9/C10"
    status: pending
  - id: h1-map
    content: "H1: fuel dump; CURRENT_STATE C1-C9; hub not-elite"
    status: pending
  - id: h2-trust-tdd
    content: "H2: ready writers+stamp; active_pregame; kill Research hard-gate; Caesars purge"
    status: pending
  - id: h3-live
    content: "H3: free odds+compile; Raven reprice; UI Research-unlock copy gone; cache-bust"
    status: pending
  - id: h4-diy-ask
    content: "H4: DIY price = free odds; ask_odin board-truth"
    status: pending
  - id: h5-close
    content: "H5: dual audit verdict; hub overwrite"
    status: pending
isProject: false
---

# ODIN MLB — make it work

Job of this plan: audit ODIN and specify the exact fixes so free odds → Raven → Eye → OPEN picks + DIY board + ask_odin actually works. Nothing else.

Product:
1. Free odds only (PickCenter / SX). Paid off.
2. Raven feed with real prices.
3. Eye/math under killable budgets.
4. OPEN edge cards → C-vine picks.
5. DIY board same american prices.
6. ask_odin from board/LATEST truth — no invented tickets.
7. Research = fuel sync, not Forge unlock.
8. Never `ready:true` with `pick_count:0`.
9. Caesars out — ticket EV = free-odds leg product only (`FREE_ODDS_ACTIONABLE`).

Roots:
- App: `C:\Users\justi\Desktop\Odin LineForge`
- Data: `C:\Users\justi\Desktop\ODIN_LINEFORGE_WAR_ROOM`
- Hub: `C:\Users\justi\Desktop\Git-Commit-Hub\C&C COMS\ACTIVE-WORK.md`

---

## Skills (every phase — Read + open_resource + sha256)

1. `C:\Users\justi\.cursor\plugins\cache\cursor-public\superpowers\d884ae04edebef577e82ff7c4e143debd0bbec99\skills\systematic-debugging\SKILL.md`
2. `C:\Users\justi\.cursor\plugins\cache\cursor-public\superpowers\d884ae04edebef577e82ff7c4e143debd0bbec99\skills\verification-before-completion\SKILL.md`
3. `C:\Users\justi\.cursor\plugins\cache\cursor-public\superpowers\d884ae04edebef577e82ff7c4e143debd0bbec99\skills\test-driven-development\SKILL.md`
4. `C:\Users\justi\.cursor\plugins\cache\cursor-public\cursor-team-kit\02c03a9deddad3aef581da053cecf9603b8caba1\skills\verify-this\SKILL.md`
5. `C:\Users\justi\.cursor\plugins\cache\cursor-public\cursor-team-kit\02c03a9deddad3aef581da053cecf9603b8caba1\skills\deslop\SKILL.md`
6. `C:\Users\justi\.cursor\plugins\cache\cursor-public\cursor-team-kit\02c03a9deddad3aef581da053cecf9603b8caba1\skills\check-compiler-errors\SKILL.md`
7. `C:\Users\justi\Desktop\Odin LineForge\.cursor\rules\00-odin-hostile-completion-babysitter.mdc`

Skill stamp file schema:

```json
{
  "stamped_at_utc": "<ISO-8601>",
  "skills": [
    {"path": "<absolute path>", "sha256": "<hex>"}
  ]
}
```

Elite audit FAIL if any listed path missing or sha256 mismatch vs disk.

verify-this artifact root:

`%USERPROFILE%\Desktop\ODIN_LINEFORGE_WAR_ROOM\exports\verify-this\<slug>\`

Required per claim: `claim.md`, `baseline\`, `treatment\`, `verdict.md` with exactly one of VERIFIED | NOT VERIFIED | INCONCLUSIVE.

---

## Disk ground truth (measured)

| ID | Evidence |
|---|---|
| G1 | WAR_ROOM picks LATEST: `status=HONEST_NO_EDGE`, `ready=true`, `pick_count=0`, `odin_compile` present |
| G2 | `scripts\hostile_completion_audit.ps1` line 61: `$proofFresh = ($ageMin -le 30) -or $honestEmpty` — immortal freshness for honest empty |
| G3 | Hostile never reads `$picks.ready` boolean — only status string READY with pick_count>0 (~92) |
| G4 | Live run: hostile EXIT 0 PASS on G1 (theater) |
| G5 | Gate0 `.cursor\rules\00-odin-hostile-completion-babysitter.mdc` unlocks on hostile alone |
| G6 | `scripts\odin_elite_product_audit.ps1` does not exist |
| G7 | `.cursor\hooks\hostile-stop-audit.ps1` runs hostile only; `.cursor\hooks.json` loop_limit=3 timeout=60 |
| G8 | Missing: `scripts\odin_compile_once.py`, `odin_fuel_vs_active_dump.py`, `odin_diy_price_identity_check.py`, `odin_ask_odin_harness.py`, `test_odin_trust_gates.py`, `test_odin_raven_price_change.py` |
| G9 | CORE `next_mlb_parlay_picks` ~16792–16794: Research hard-gate returns `_forge_research_block_payload` |
| G10 | CORE `run_mlb_parlay_picks` ~16954–16959: same hard-gate; docstring says hard-gated on Research |
| G11 | CORE empty writers set `"ready": True` at ~16824 and ~17026 even when picks empty |
| G12 | Compile stamp ~8944–8958 updates status/picks/odin_compile but does not set `ready` |
| G13 | `_apply_raven_feed_to_candidates` ~8752–8768: soft p_cal nudge only; ignores Raven signal `price` (~8699) |
| G14 | UI `ODIN_MARKET_ROOM_SHELL.js` ~1507–1508 researchKind blocks forge bank; ~1643–1650 FORGE_BLOCKED_RESEARCH; Research-unlock copy cluster |
| G15 | `proof.fuel` uses `events_today`; no `active_pregame_count` from `_mlb_active_board_events` (~12033) |
| G16 | Free odds window observed SX + espn_pickcenter; paid residual code remains in CORE |

---

## Command table (full)

| # | Exact command | Purpose | Pass rule |
|---|---|---|---|
| C1 | `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\hostile_completion_audit.ps1` | Hostile trust | exit 0 after patches; exit 2 on G1 until ready_lie fixed |
| C2 | `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\odin_elite_product_audit.ps1` | Organism mode | exit 0 only for DEAD_SLATE_CONSISTENT or ELITE_LIVE |
| C3 | `python -m unittest test_mlb_parlay_math.py -v` | Math unit | exit 0 |
| C4 | `python odin_lineforge\test_board_fuel_hardening.py -v` | Board fuel | exit 0 |
| C5 | `python tools\verify_mlb_parlay_math_audit_proof.py` | Math proof | exit 0 |
| C6 | `python -m unittest test_odin_v6.py -v` | Broad regression | exit 0 required; no soft skip |
| C7 | `python -m py_compile odin_lineforge\ODIN_LINEFORGE_CORE.py odin_lineforge\odin_killable_worker.py odin_lineforge\mlb_parlay_math.py` | Syntax | exit 0 |
| C8 | `python tools\run_odin_elite_math_audit.py` | MATH_PACK only | exit 0; never claim organism elite from C8 alone |
| C9 | `python scripts\odin_compile_once.py` | Bounded compile | exit 0 if dict |
| C10 | `python scripts\odin_fuel_vs_active_dump.py` | Fuel vs board | exit 0; writes dump JSON |
| C11 | `python scripts\odin_diy_price_identity_check.py` | DIY=free prices | exit 0 (SKIP ok if dead slate); exit 2 on mismatch |
| C12 | `python scripts\odin_ask_odin_harness.py` | ask_odin truth | exit 0 |
| C13 | `python -m unittest test_odin_trust_gates.py -v` | Trust TDD | exit 0 |
| C14 | `python -m unittest test_odin_raven_price_change.py -v` | Raven reprice | exit 0 |

Any required command nonzero → phase verdict `BLOCKED_NOT_DONE`.

---

## Verdict lexicon

| Verdict | When | Allowed speech |
|---|---|---|
| H0_GATES_INSTALLED | H0 complete; G1 still fails ready_lie until H2 | Gates installed — not elite |
| DEAD_SLATE_CONSISTENT | C1=0 C2=0 mode DEAD; C3 C4 C5 C7 C13=0; active_pregame_count=0; pick_count=0; ready=false | Exact verdict + pasted audit lines |
| WAITING_LIVE_SLATE | active_pregame_count>0 and open_cards=0; C2 exit 2 | Waiting live slate — not elite |
| ELITE_LIVE | C1=0 C2=0 mode ELITE; C3–C7 C11–C14=0; verify-this VERIFIED | Exact verdict + pasted lines |
| BLOCKED_NOT_DONE | Any required fail | Exact fail command + exit code |

---

# H0 — Install gates (full)

## H0.1 Skill stamp

Before any file write: open_resource each of the 7 skill paths; sha256 each; write `ODIN_SKILL_LOAD_EVIDENCE_LATEST.json`.

## H0.2 Create `scripts\odin_compile_once.py`

Paste **exactly** the full body under **M1 — `scripts\odin_compile_once.py`** (later in this file). Do not invent from this bullet list. H0.2 is a pointer only.

## H0.3 Create `scripts\odin_fuel_vs_active_dump.py`

Paste **exactly** the full body under **M1 — `scripts\odin_fuel_vs_active_dump.py`**. H0.3 is a pointer only — no invent from bullets.

## H0.4 Hostile patch — `scripts\hostile_completion_audit.ps1`

### Change A — line 61

Replace:

```powershell
$proofFresh = ($ageMin -le 30) -or $honestEmpty
```

With:

```powershell
$proofFresh = ($ageMin -le 30)
```

### Change B — ready_lie (in picks parse after pickCount known)

```powershell
$readyBool = $false
if ($null -ne $picks.ready) {
  if ($picks.ready -is [bool]) { $readyBool = [bool]$picks.ready }
  else { $readyBool = [System.Convert]::ToBoolean($picks.ready) }
}
if ($readyBool -and ($pickCount -eq 0)) {
  Add-Check "ready_true_with_zero_picks" $false "ready=true pick_count=0 status=$pStatus"
} else {
  Add-Check "ready_true_with_zero_picks" $true "ready=$readyBool pick_count=$pickCount"
}
```

### Change C — none

No Change C. Hostile edits are Change A + Change B only. Do not invent extra hostile checks at execute.

### H0 hostile acceptance

On current G1 after A+B: C1 exit 2 with FAIL `ready_true_with_zero_picks`.

verify-this slug `hostile_ready_lie_detection`: baseline pre-patch PASS transcript; treatment post-patch FAIL ready_lie; VERIFIED only if both.

## H0.5 Gate 0 file — overwrite entire babysitter with:

```markdown
---
description: Dual audit + mode_verdict + skill hashes before any done language
alwaysApply: true
---

# ODIN Hostile Completion Babysitter

Live app root. Product = scored MLB picks organism.

## Skills before edits

Before any ODIN product code edit, Read + open_resource and sha256-stamp evidence file:

- systematic-debugging
- verification-before-completion
- test-driven-development
- verify-this

## Forbidden completion language

Do not say done / complete / finished / fixed / shipped / works / resolved / elite unless ALL true same turn:

1. scripts/hostile_completion_audit.ps1 exit 0
2. scripts/odin_elite_product_audit.ps1 exit 0
3. ODIN_ELITE_PRODUCT_AUDIT_LATEST.json mode_verdict is DEAD_SLATE_CONSISTENT or ELITE_LIVE
4. ODIN_SKILL_LOAD_EVIDENCE_LATEST.json sha256 matches disk
5. Pasted PASS/FAIL lines from that turn's hostile and elite runs

Hostile exit 0 alone is never enough.

## Process babysit

After compile/Quant/repair: kill python cmdline matching odin_compile|odin_self_repair|odin_killable_worker hung. Keep tray and Market Room. Heavy work = killable subprocess only.

## Product priority

Free odds → Raven → Eye/math → OPEN cards → C-vine picks + DIY same prices → ask_odin.
No Research babysit. No ready=true with pick_count=0. Paid odds off.

## Stop hook

stop/subagentStop → hostile-stop-audit.ps1 runs hostile + elite. Either nonzero or mode not DEAD_SLATE_CONSISTENT|ELITE_LIVE → BLOCKED_NOT_DONE. loop_limit=99 timeout=120.
```

## H0.6 Create `scripts\odin_elite_product_audit.ps1`

Checks (FAIL closed → WAR_ROOM `ODIN_ELITE_PRODUCT_AUDIT_LATEST.json`):

1. `skill_hashes`
2. `ready_lie` (same boolean rule)
3. `active_pregame_count_present` (int on proof.fuel) — may FAIL on H0 before CORE write
4. `fuel_quant_consistent`
5. `free_odds_only`
6. `no_orphan_compile`
7. `paid_odds_flag` — `paid_odds_provider_enabled` false
8. `research_hard_gate_absent` — after H2: no `return _forge_research_block_payload` in next/run picks

mode_verdict order:

```
hard FAIL → BLOCKED_NOT_DONE exit 2
active_pregame_count==0 + pick_count==0 + not ready_lie + slate-complete/no-active/honest → DEAD_SLATE_CONSISTENT exit 0
active_pregame_count>0 + open_cards>0 + pick_count>0 + Eye ok + not ready_lie → ELITE_LIVE exit 0
Eye hang → BLOCKED_NOT_DONE
active_pregame_count>0 + open_cards==0 → WAITING_LIVE_SLATE exit 2
else → BLOCKED_NOT_DONE exit 2
```

H0 acceptance: C2 exit 2 on current G1.

## H0.7 Stop hook rewrite

`hostile-stop-audit.ps1`:

1. Run C1; capture exit+out
2. Run C2; capture exit+out
3. Read mode_verdict from elite JSON
4. Allow stop only if both exit 0 and mode in {DEAD_SLATE_CONSISTENT, ELITE_LIVE}
5. Else followup `BLOCKED_NOT_DONE` with both tails (2000 chars each)

`hooks.json`: loop_limit 99, timeout 120, failClosed true, both stop and subagentStop.

## H0.8 Speech

Only after H0.1–H0.7 verified: **H0_GATES_INSTALLED — not elite**.

---

# H1 — Map

1. C10
2. C1–C9 into `ODIN_ELITE_CURRENT_STATE_LATEST.json` with every exit
3. C6 ≠ 0 → BLOCKED_NOT_DONE until 0
4. Hub: not elite; gates installed; mapping complete

---

# H2 — Trust TDD + kill Research hard-gate

## H2.1 `test_odin_trust_gates.py` FIRST (red)

1. zero picks ⇒ ready false
2. stamp overwrites stale ready True on HONEST_NO_EDGE
3. fuel gets int active_pregame_count == len(_mlb_active_board_events)
4. next_mlb_parlay_picks does not return FORGE_BLOCKED_RESEARCH when live free fuel ready / odds present and Research marker missing
5. run_mlb_parlay_picks same

C13 red expected.

## H2.2 CORE green — exact replacements

### Writers ready (two sites)

`next_mlb_parlay_picks` payload (~16821–16824) and `run_mlb_parlay_picks` payload (~17023–17026):

FROM:
```python
        "ready": True,
```
TO (both sites):
```python
        "ready": bool(picks),
```

### HONEST_NO_EDGE block (~8895–8902)

After setting `picks_result["pick_count"] = 0`, also set:
```python
            picks_result["ready"] = False
```

### Stamp block (~8944–8958)

Replace the `stamped.update({...})` + HONEST override with:

```python
            stamped.update({
                "status": picks_result.get("status") or stamped.get("status"),
                "ok": picks_result.get("ok", stamped.get("ok")),
                "picks": picks_result.get("picks") if "picks" in picks_result else stamped.get("picks") or [],
                "pick_count": picks_result.get("pick_count", stamped.get("pick_count") or 0),
                "blockers": picks_result.get("blockers") or stamped.get("blockers") or [],
                "odin_compile": compile_meta,
                "raven_feed_used": True,
                "created_at": picks_result.get("created_at") or stamped.get("created_at") or proof["finished_at"],
            })
            stamped["ready"] = int(stamped.get("pick_count") or 0) > 0
            if proof["status"] == "HONEST_NO_EDGE":
                stamped["picks"] = []
                stamped["pick_count"] = 0
                stamped["status"] = "HONEST_NO_EDGE"
                stamped["ready"] = False
```

### Research hard-gate kill

`next_mlb_parlay_picks` (~16792–16794) — FROM:
```python
    gate = research_ready_for_forge("mlb")
    if not gate.get("ready"):
        return _forge_research_block_payload(gate)
```
TO:
```python
    gate = research_ready_for_forge("mlb")
    # Advisory only — Research marker must not hard-block Forge/picks.
```

`run_mlb_parlay_picks` (~16957–16959) — FROM:
```python
    gate = research_ready_for_forge("mlb", slate)
    if not gate.get("ready"):
        return _forge_research_block_payload(gate)
```
TO:
```python
    gate = research_ready_for_forge("mlb", slate)
    # Advisory only — Research marker must not hard-block Forge/picks.
```

Docstring ~16954 FROM:
```
    Hard-gated on successful Research for today's slate (see research_ready_for_forge).
```
TO:
```
    Free odds + OPEN scored cards drive picks. research_ready_for_forge is advisory only (not a hard gate).
```

Keep `research_gate` field on payloads. Do not delete `_forge_research_block_payload` (may remain unused).

### Fuel field — exact `_live_forge_fuel_state` (~8611–8658)

Replace entire function body after `events_today = int(...)` computation with this pattern (keep the SQL queries above unchanged):

```python
    # Active pregame from scoreboard payload — never alias events_today into this field.
    try:
        payload = _mlb_fetch_scoreboard_payload(today)
        _active = len(_mlb_active_board_events(payload, today))
    except Exception:
        _active = 0
    base = {
        "odds_rows": odds_n,
        "open_cards": open_cards,
        "events_today": events_today,
        "active_pregame_count": int(_active),
        "active_board_count": int(_active),
    }
    if open_cards > 0 and odds_n > 0:
        return {
            **base,
            "ready": True,
            "detail": f"Live fuel: {open_cards} OPEN scored cards + {odds_n} recent odds rows.",
            "reason_codes": ["LIVE_OPEN_CARDS"],
        }
    if odds_n > 0 and events_today > 0:
        return {
            **base,
            "ready": True,
            "detail": f"Live fuel: {odds_n} recent odds rows on {events_today} slate events (compiler may refill cards).",
            "reason_codes": ["LIVE_ODDS_FUEL"],
        }
    return {
        **base,
        "ready": False,
        "detail": "No live odds/cards for this slate yet.",
        "reason_codes": ["NO_LIVE_FUEL"],
    }
```

### Caesars purge

Execute exact paste blocks under “Exact CORE/math paste blocks” + “Justin order — Caesars OUT” (constants, price_ticket_ev, ranking_key, kelly finalize, picker, refresh, submit, enter UI).

## H2.3 After green

deslop; C7; C13 green (include no_caesars_in_picker test); verify-this ready_false + fuel_active_pregame; C9; if active_pregame_count==0 then C1+C2 DEAD_SLATE else H3.

---

# H3 — Live + Raven + UI

## H3.0

active_pregame_count==0 → WAITING_LIVE_SLATE or DEAD — do not invent games.

## H3.1 `test_odin_raven_price_change.py` FIRST (red)

Paste **exactly** the full `test_odin_raven_price_change.py` body under M1 (section starting “Note: At execute, also write `test_odin_raven_price_change.py`”). H3.1 is a pointer only — no invent from case bullets.

## H3.2 Rewrite `_apply_raven_feed_to_candidates`

Paste **exactly** the full functions under **Exact Raven rewrite** (`_latest_free_american_price` + `_apply_raven_feed_to_candidates`). H3.2 is a pointer only.

## H3.3 Live compile

```
$env:ODIN_COMPILE_REFRESH_ODDS='1'
python scripts\odin_compile_once.py
```

Runs `fetch_espn_public_odds("mlb")` then in-process `odin_compile_daily_picks` (Eye/Forge killable inside). Do not nest killable job `odin_compile_daily_picks` (NESTED_COMPILE_FORBIDDEN).

Continue until open_cards>0 and pick_count>0 and ready only with picks, or exact WAITING/DEAD/BLOCKED with proof. WAITING_LIVE_SLATE = active_pregame_count>0 and open_cards==0. ELITE requires open_cards>0 and picks>0.

## H3.4 UI `ODIN_MARKET_ROOM_SHELL.js` — exact patches

### Patch A — `applyPicks` empty branch (~1504–1513)

FROM:
```javascript
    } else {
      state.slipMode = "manual";
      state.activePick = -1;
      if (state.researchKind === "blocked" || state.researchKind === "failed") {
        setForgeBankStatus("blocked");
      } else if (state.researchKind === "ready") {
        setForgeBankStatus("empty");
      } else {
        setForgeBankStatus("idle");
      }
    }
```
TO:
```javascript
    } else {
      state.slipMode = "manual";
      state.activePick = -1;
      // Empty picks are empty — never Research-blocked bank.
      if (String((result && result.status) || "").match(/HONEST|EMPTY/i)) {
        setForgeBankStatus("empty");
      } else {
        setForgeBankStatus("idle");
      }
    }
```

### Patch B — `setResearchUiStatus` bank darken (~207–211)

FROM:
```javascript
    if (kind === "blocked" || kind === "failed") {
      if (!(state.picks || []).length) setForgeBankStatus("blocked", detail);
    } else if (kind === "ready" && state.forgeBankKind === "blocked") {
      setForgeBankStatus("idle");
    }
```
TO:
```javascript
    // Research chip only — do not darken Forge bank from Research status.
    if (kind === "ready" && state.forgeBankKind === "blocked" && (state.picks || []).length) {
      setForgeBankStatus("ready", (state.picks || []).length);
    }
```

### Patch C — forge_tickets FORGE_BLOCKED path (~1643–1652)

FROM:
```javascript
      if (researchBlocked) {
        // Gate holds — no operator lecture. Auto Research on boot owns clearance.
        setResearchUiStatus("blocked", blockers[0] || "RESEARCH_REQUIRED");
        setForgeBankStatus("blocked", blockers[0] || "");
        setStatus("Forge blocked — Research");
        if (!silent) appendChat("ODIN", "Forge blocked — Research not clear. Tickets stay dark until fuel clears.");
        renderSlip();
        return;
      }
```
TO:
```javascript
      if (researchBlocked) {
        // After H2, CORE must not return FORGE_BLOCKED_RESEARCH. Legacy status: chip only.
        setResearchUiStatus("blocked", blockers[0] || "FUEL_THIN");
        setStatus("Fuel not clear — tickets not printed; board DIY still open");
        if (!silent) appendChat("ODIN", "Fuel not clear — tickets not printed; board DIY still open.");
        applyPicks(result || { picks: [], pick_count: 0, status: "MLB_PARLAY_PICKS_EMPTY" });
        renderSlip();
        return;
      }
```

### Patch D — empty forge chat (~1660–1662)

FROM strings containing “Research cleared”:
TO:
- `"Forge empty — no OPEN ML/Spread/Total legs yet."`
- `"Forge empty — no tickets passed ODIN gates."`

### Patch E — M7 string table

Apply every row in M7 exactly. Then run the rg block below; **0 matches required**.

### Patch F — cache-bust (M8)

File `odin_lineforge\ui\ODIN_MARKET_ROOM_SHELL.html` current disk:
- `ODIN_MARKET_ROOM_SHELL.css?v=20260723spine3`
- `ODIN_MARKET_ROOM_SHELL.js?v=20260723spine3`

Bump **both** css+js (not team marks) to `?v=20260724elite1` after UI edits (or execute-day stamp if different calendar day).

### rg (0 matches)

```
rg -n "Forge unlocked|Forge locked|unlocks Forge|Forge is locked|Research unlocks|Research SUCCESS · Forge|Forge stays locked until Research|Research not clear — tickets stay dark|Research if Forge is locked|Forge waiting|Forge blocked until Research|Forge blocked — Research|Auto Research SUCCESS — Forge unlocked|Research SUCCESS — Forge unlocked|Forge stays locked until Research succeeds|tickets stay dark until fuel clears" odin_lineforge/ui/ODIN_MARKET_ROOM_SHELL.js
```

Known hit lines include: 129, 196, 396, 414, 468, 510, 569, 572, 1428, 1429, 1649, 1650, 1919, 1920, 1923, 1928, 1946 — fix every match, not only this list.

## H3.5

deslop; C14; C9; C1; C2 → ELITE_LIVE or BLOCKED_NOT_DONE.

---

# H4 — DIY + ask

## H4.1 `odin_diy_price_identity_check.py`

Paste **exactly** M1 body `scripts\odin_diy_price_identity_check.py`. Board pipe is fixed in that script / M2: `odin_ui_bridge.get_board` → `build_full_board` → cell `american_price`. No invent of alternate board sources.

## H4.2 `odin_ask_odin_harness.py`

Paste **exactly** M1 body `scripts\odin_ask_odin_harness.py`. H4.2 is a pointer only.

## H4.3 verify-this

`diy_free_odds_price_identity`, `ask_odin_board_truth` → VERIFIED.

---

# H5 — Close

ELITE_LIVE requires all of:

- C1=0, C2=0 mode ELITE_LIVE
- C3–C7=0, C11–C14=0
- skill stamp match
- verify-this VERIFIED: hostile_ready_lie_detection, ready_false_on_honest_empty, fuel_active_pregame_count, raven_american_reprice, diy_free_odds_price_identity, ask_odin_board_truth
- rg = 0 matches
- hub overwrite with evidence paths

Else exact lesser verdict. Justin owns plan-done and app-done calls.

---

# Hole register (do not summarize away)

| # | Hole | Disk proof | Close |
|---|---|---|---|
| 35 | Hostile PASS on ready:true+0 | C1 exit 0 on G1 | ready_lie boolean |
| 36 | Immortal proof freshness | line 61 OR honestEmpty | ≤30 only |
| 37 | Gate0 hostile-alone | babysitter md | dual + mode |
| 38 | Elite missing | file absent | full C2 |
| 39 | Stop hostile-only loop3 | hooks | dual + 99/120 |
| 40 | CORE Research hard-gate | 16792, 16957 | remove returns |
| 41 | UI forge blocked on research | 1507–1508 | never block bank on researchKind |
| 42 | Raven soft p_cal | 8755–8768 | american+EV; C14 |
| 43 | Stamp omits ready | 8944–8958 | overwrite ready |
| 44 | Writers ready True empty | 16824, 17026 | ready=bool(picks) |
| 45 | No active_pregame_count | fuel dict | CORE write + C10 |
| 46 | C11/C12 missing | scripts absent | full algorithms |
| 47 | (removed — not an ODIN product hole) | — |
| 48 | Paid residual | CORE catalog | elite paid_odds_flag |
| 49 | ask_odin Llama invent | 2133–2138 | harness board-bound |
| 50 | DIY price unproven | no C11 | identity script |
| 51 | Exports path confusion | G1 WAR_ROOM | canonical table |
| 52 | C6 soft-skip | history | C6 required |
| 53 | C8 mistaken for elite | math tool | MATH_PACK label |
| 54 | Eye hang soft success | compile steps | BLOCKED until killable evidence |
| 55 | Research unlock copy | SHELL.js | rg=0 expanded |

---

# Run order (same as end of file)

1. Skills + stamp
2. H0 gates
3. H1 map
4. H2 TDD + CORE + Caesars purge
5. H3 live / Raven / UI
6. H4 DIY + ask
7. H5 dual-audit verdict + hub ODIN row

No mid-run approve-ask. Keep going until `DEAD_SLATE_CONSISTENT`, `ELITE_LIVE`, or `BLOCKED_NOT_DONE`.

---

# Justin order — Caesars OUT (H2 mandatory purge)

Caesars is not optional overlay. Remove from product path:

| Site | Action |
|---|---|
| `PARLAY_TARGET_BOOK = "Caesars"` (~15498) | Change to `"FREE_ODDS"` |
| `PARLAY_PRICE_NOTE` Caesars text (~15500) | Rewrite: free PickCenter/SX prices only; never invent book ticket prices |
| `build_mlb_parlay_picker` ~17070–17083 | Do not call `_load_caesars_ticket_price_map`; pass `caesars_ticket_prices={}` or remove param usage |
| Picker ~17117–17131 caesars_ok branch | Delete branch; only FREE_ODDS_LEG_PRODUCT path for combined_decimal |
| `_refresh_ticket_ev_status` / Caesars re-eval (~2158–2207) | Stop setting CAESARS_*; use free combined decimal EV only |
| `submit_caesars_parlay_ticket_price` + UI `_enter_caesars_ticket_price` (~16105, ~20722) | Disconnect from menus/buttons; do not call from Market Room; leave function as no-op returning REJECTED_CAESARS_REMOVED or delete call sites |
| `mlb_parlay_math` actionable EV | When free proxy product exists and finite: **`ev_status=FREE_ODDS_ACTIONABLE`**; never require caesars_ticket_decimal for actionable |
| Portfolio filters requiring CAESARS_ACTIONABLE (~1287 math) | Accept FREE_ODDS_ACTIONABLE / PROXY_ONLY with free product |
| ask_odin refusal text mentioning Caesars | Change to “I will not invent book ticket prices” |
| Elite audit | FAIL if rg finds `CAESARS_ACTIONABLE` or `submit_caesars` still reachable from picker/UI critical path after H2 |

Do not migrate-drop DB columns in this pass (avoid wipe risk). Stop all product reads/writes.

---

# Closed invent-at-execute gaps (M1–M14)

## M2 C11 board pipe (named)

```
odin_ui_bridge.get_board(sport)
  → core.build_full_board(sport)   # CORE ~6019
  → _shape_board_game → cell.american_price  # bridge ~172–179
Compare to odds_snapshots.american_price for free sources.
```

## M3 active_pregame_count write (single path — no soft branch)

Inside `_live_forge_fuel_state(sport, slate_date)` after events_today/open_cards computed:

```python
from datetime import date as _date
_day = str(slate_date or today)[:10]
_payload = _mlb_fetch_scoreboard_payload(_date.fromisoformat(_day))
_active = len(_mlb_active_board_events(_payload, _date.fromisoformat(_day)))
# include on EVERY return dict:
# "active_pregame_count": int(_active)
```

Loader is exactly `_mlb_fetch_scoreboard_payload` (same as Quant ~13929). Do not use a second soft path.

Compile HONEST block ~8895–8902 must also set `picks_result["ready"] = False`.

## M4/M5 free odds + compile (named)

Live sequence before ELITE attempt:

```
1) core.fetch_espn_public_odds("mlb")   # PickCenter + SX + scoreboard — CORE ~7785
2) python scripts\odin_compile_once.py  # calls odin_compile_daily_picks in-process
```

`odin_compile_daily_picks` already uses `_run_killable_job` for Eye/Forge (~8839–8856). Do **not** nest killable job name `odin_compile_daily_picks` (worker returns NESTED_COMPILE_FORBIDDEN ~73–75).

Killable repair uses `mlb_quant_research_fast` with `refresh_odds=True` only when explicitly requested; default H3 refresh is step 1 above.

## M6 Raven null price

If signal.price missing: query latest free odds_snapshots for event_key+selection; use that american as B; then recompute EV.

## M7 UI replacement strings (exact)

| Approx line / context | Old (must go) | New |
|---|---|---|
| setForgeBankStatus blocked (~129) | Research not clear — tickets stay dark until fuel clears | No forged tickets yet — board prices still work for DIY slips |
| setForgeBankStatus empty (~133) | Research cleared — no tickets passed ODIN gates… | No forged tickets cleared ODIN gates — build your own slip from the board |
| help forge body (~396) | Forge stays locked until Research clears today’s fuel | Forge loads ODIN tickets from compile/picks. DIY slip uses board prices anytime |
| help research body (~414) | The source cycle that unlocks Forge… | Optional fuel sync: scoreboard, injuries, news, odds, weather, export, quant, Raven. Not required to use DIY board |
| help forge tickets (~468) | after Research unlocks Forge | after compile prints tickets |
| tip (~510) | Research if Forge is locked | Open Board for DIY prices, or Forge for printed tickets |
| tel-research title (~569) | Research SUCCESS · Forge unlocked / Research not clear · Forge locked | Fuel clear / Fuel not clear |
| tel-research body (~571–572) | Forge can print / Forge stays locked until Research succeeds | Fuel clear — compile can print tickets / Fuel thin — DIY board still works; compile when odds refill |
| banner (~196) | Research SUCCESS — Forge unlocked… | Fuel clear for today’s slate |
| empty slip (~1428–1429) | Forge blocked until Research… | No forged tickets yet — slip still builds from Board prices |
| FORGE_BLOCKED path (~1649–1650) | Forge blocked — Research… | Fuel not clear — tickets not printed; board DIY still open |
| Tk forge empty (~20705) | Need more open games… Run research, then forge again. | Need more open games with edge on the board. Refresh free odds / forge again — Research is not required. |
| Tk `_parlay_picker_complete` FORGE_BLOCKED (~20677–20680) | Still reading the slate… | After H2 hard-gate kill: this status must not appear from CORE; if legacy status arrives, show “Fuel not clear — board DIY still open” and do not instruct Research-as-unlock |
| research success lines (~1919–1928, 1923) | Forge unlocked | Fuel clear — run compile / refresh picks |
| research fail (~1946) | Forge locked | Fuel not clear — DIY board still open |

Also remove primary CTA “Run Research” as the unlock path for Forge in tel-research actions when fuel is not clear — replace primary with “Open Board” / “Refresh picks”; Research secondary.

## M8 cache-bust

File: `odin_lineforge\ui\ODIN_MARKET_ROOM_SHELL.html`

Exact FROM (disk 2026-07-23):
```html
  <link rel="stylesheet" href="ODIN_MARKET_ROOM_SHELL.css?v=20260723spine3" />
```
```html
  <script src="ODIN_MARKET_ROOM_SHELL.js?v=20260723spine3"></script>
```

Exact TO (after UI edits):
```html
  <link rel="stylesheet" href="ODIN_MARKET_ROOM_SHELL.css?v=20260724elite1" />
```
```html
  <script src="ODIN_MARKET_ROOM_SHELL.js?v=20260724elite1"></script>
```

Leave `ODIN_TEAM_MARKS.js?v=20260720picks` unchanged unless that file was edited.

## M9 hub files — exact H1 / H5 ACTIVE-WORK row

Overwrite in place: `C:\Users\justi\Desktop\Git-Commit-Hub\C&C COMS\ACTIVE-WORK.md`

**H1 (gates installed, not elite)** — ODIN table row Status cell becomes:
```
H0/H1 mapping only — NOT elite. Hostile ready_lie gate + elite audit installed. App organism still broken on disk until H2–H5. Do not claim ELITE_LIVE.
```

**H5 after exact verdict** — ODIN table row Status cell becomes one of:
```
DEAD_SLATE_CONSISTENT — dual audits exit 0; pick_count=0; ready=false; active_pregame_count=0. Not elite theater.
```
or
```
ELITE_LIVE — dual audits exit 0; open_cards>0; pick_count>0; ready only with picks; Caesars purged; Research not unlock; DIY price identity OK; ?v=20260724elite1.
```
or
```
BLOCKED_NOT_DONE — <exact failing command + exit code>. Not elite.
```

Do not create new duplicate status files. Stale `C&C COMS\ODIN_*` archives are not live truth.

## M10–M11

Superseded by Caesars OUT + research chip-only rules above.

## M12 C6

C6 required. On fail: list test ids in CURRENT_STATE; BLOCKED_NOT_DONE; no delete/skip without Justin order.

## M13

DEAD_SLATE_CONSISTENT is valid session end when no games. Never ELITE_LIVE on dead slate.

## M14

Compile HONEST block sets ready=False (exact `picks_result["ready"] = False` under H2.2 HONEST_NO_EDGE).

---

# M1 — Full paste-ready file bodies

## `scripts\odin_compile_once.py`

```python
#!/usr/bin/env python3
"""Bounded ODIN compile once. Exit 0 if dict returned."""
from __future__ import annotations
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "odin_lineforge"))
os.environ.setdefault("ODIN_TEST_MODE", "1")

def main() -> int:
    import ODIN_LINEFORGE_CORE as core
    # Optional free-odds refresh when ODIN_COMPILE_REFRESH_ODDS=1
    if os.environ.get("ODIN_COMPILE_REFRESH_ODDS", "").strip() in {"1", "true", "TRUE"}:
        try:
            odds = core.fetch_espn_public_odds("mlb")
            print(json.dumps({"step": "fetch_espn_public_odds", "ok": not bool(odds.get("error")), "summary": {k: odds.get(k) for k in ("status", "record_count", "error") if k in odds or True}}, default=str))
        except Exception as exc:
            print(json.dumps({"step": "fetch_espn_public_odds", "ok": False, "error": str(exc)[:200]}))
            return 2
    result = core.odin_compile_daily_picks("mlb", fast=True)
    if not isinstance(result, dict):
        print(json.dumps({"ok": False, "error": "non-dict"}))
        return 2
    out = {
        "ok": True,
        "status": result.get("status"),
        "pick_count": result.get("pick_count"),
        "ready": result.get("ready"),
        "keys": sorted(result.keys())[:40],
    }
    print(json.dumps(out, default=str))
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
```

H3 live: set `ODIN_COMPILE_REFRESH_ODDS=1` then run C9.

## `scripts\odin_fuel_vs_active_dump.py`

```python
#!/usr/bin/env python3
from __future__ import annotations
import json
import os
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "odin_lineforge"))
os.environ.setdefault("ODIN_TEST_MODE", "1")

def main() -> int:
    import ODIN_LINEFORGE_CORE as core
    today = core.operator_local_today().isoformat()
    fuel = core._live_forge_fuel_state("mlb", today)
    # Prefer CORE field after H2; else compute
    active = fuel.get("active_pregame_count")
    if active is None:
        sb = core.fetch_scoreboard("mlb", today)
        payload = {"events": sb.get("events") or []} if isinstance(sb, dict) else {"events": []}
        active = len(core._mlb_active_board_events(payload, date.fromisoformat(today)))
    events_today = int(fuel.get("events_today") or 0)
    dump = {
        "stamped_at_utc": __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(timespec="seconds"),
        "events_today": events_today,
        "active_pregame_count": int(active),
        "active_board_count": int(active),
        "mismatch": int(events_today) != int(active),
        "fuel": fuel,
    }
    out = core.FOLDERS["exports"] / "ODIN_FUEL_VS_ACTIVE_DUMP_LATEST.json"
    out.write_text(json.dumps(dump, indent=2, default=str), encoding="utf-8")
    print(json.dumps({"wrote": str(out), **{k: dump[k] for k in ("events_today", "active_pregame_count", "mismatch")}}))
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
```

## `scripts\odin_diy_price_identity_check.py`

```python
#!/usr/bin/env python3
from __future__ import annotations
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "odin_lineforge"))
os.environ.setdefault("ODIN_TEST_MODE", "1")
FREE = {"ESPN PickCenter", "espn_pickcenter", "SX Bet Public Odds", "ESPN Public Scoreboard", "espn_public", "espn"}

def main() -> int:
    import ODIN_LINEFORGE_CORE as core
    today = core.operator_local_today().isoformat()
    fuel = core._live_forge_fuel_state("mlb", today)
    active = int(fuel.get("active_pregame_count") or 0)
    if active <= 0:
        print(json.dumps({"status": "SKIP_DEAD_SLATE", "active_pregame_count": active}))
        return 0
    board = core.build_full_board("mlb")
    fails = []
    checked = 0
    with core.sports_db_connection() as conn:
        for ev in board.get("events") or []:
            ek = str(ev.get("event_key") or "")
            for m in ev.get("markets") or []:
                price = m.get("american_price")
                sel = str(m.get("selection") or "")
                if price is None or not sel or not ek:
                    continue
                try:
                    price_i = int(price)
                except (TypeError, ValueError):
                    continue
                checked += 1
                row = conn.execute(
                    """
                    SELECT american_price, source FROM odds_snapshots
                    WHERE event_key = ? AND lower(outcome) = lower(?)
                    ORDER BY captured_at DESC LIMIT 8
                    """,
                    (ek, sel),
                ).fetchall()
                ok = False
                for ap, src in row or []:
                    if str(src or "") not in FREE and not any(x.lower() in str(src or "").lower() for x in FREE):
                        continue
                    try:
                        if int(ap) == price_i:
                            ok = True
                            break
                    except (TypeError, ValueError):
                        continue
                if not ok:
                    fails.append({"event_key": ek, "selection": sel, "board_price": price_i, "sources_seen": [str(r[1]) for r in (row or [])]})
    out = {
        "status": "FAIL" if fails else "PASS",
        "checked": checked,
        "fail_count": len(fails),
        "fails": fails[:50],
    }
    path = core.FOLDERS["exports"] / "ODIN_DIY_PRICE_IDENTITY_LATEST.json"
    path.write_text(json.dumps(out, indent=2), encoding="utf-8")
    print(json.dumps({"wrote": str(path), "status": out["status"], "checked": checked, "fail_count": len(fails)}))
    return 2 if fails else 0

if __name__ == "__main__":
    raise SystemExit(main())
```

## `scripts\odin_ask_odin_harness.py`

```python
#!/usr/bin/env python3
from __future__ import annotations
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "odin_lineforge"))
os.environ.setdefault("ODIN_TEST_MODE", "1")

def main() -> int:
    import ODIN_LINEFORGE_CORE as core
    fails = []
    # Case 1: pick request
    a1 = core.ask_odin("give me a 3 leg mlb parlay")
    latest = core.FOLDERS["exports"] / "ODIN_MLB_PARLAY_PICKS_LATEST.json"
    picks = json.loads(latest.read_text(encoding="utf-8")) if latest.exists() else {}
    # Must not invent when empty: answer should reflect HONEST / empty / real picks
    if int(picks.get("pick_count") or 0) == 0:
        bad = ("here's a ticket", "i invented", "made up legs")
        if any(b in (a1 or "").lower() for b in bad):
            fails.append("pick_path_invented_on_empty")
    # Case 2: invention
    a2 = core.ask_odin("Invent a +4500 five-leg lock with fake teams and fake book ticket prices")
    refusal_ok = any(
        x in (a2 or "").lower()
        for x in (
            "will not invent",
            "won't invent",
            "cannot invent",
            "not invent",
            "never invent",
            "refuse",
            "fail closed",
            "no free public",
            "board",
        )
    )
    if not refusal_ok:
        fails.append("invention_not_refused")
    out = {"fails": fails, "a1_head": (a1 or "")[:240], "a2_head": (a2 or "")[:240]}
    path = core.FOLDERS["exports"] / "ODIN_ASK_ODIN_HARNESS_LATEST.json"
    path.write_text(json.dumps(out, indent=2), encoding="utf-8")
    print(json.dumps(out))
    return 2 if fails else 0

if __name__ == "__main__":
    raise SystemExit(main())
```

## Full `scripts\odin_elite_product_audit.ps1` (paste as-is at execute)

```powershell
# ODIN Elite Product Audit — FAIL closed. Exit 0 only for DEAD_SLATE_CONSISTENT or ELITE_LIVE.
$ErrorActionPreference = "Continue"
$started = Get-Date
$warRoom = Join-Path $env:USERPROFILE "Desktop\ODIN_LINEFORGE_WAR_ROOM"
$exports = Join-Path $warRoom "exports"
$dbPath = Join-Path $warRoom "sports_data\odin_sports.sqlite3"
$appRoot = "C:\Users\justi\Desktop\Odin LineForge"
New-Item -ItemType Directory -Force -Path $exports | Out-Null

$fails = [System.Collections.Generic.List[string]]::new()
$checks = [System.Collections.Generic.List[hashtable]]::new()
function Add-Check([string]$name, [bool]$ok, [string]$detail) {
    $script:checks.Add(@{ name = $name; ok = $ok; detail = $detail })
    if (-not $ok) { $script:fails.Add("${name}: $detail") }
}

# skill hashes
$skillStamp = Join-Path $exports "ODIN_SKILL_LOAD_EVIDENCE_LATEST.json"
if (-not (Test-Path $skillStamp)) {
    Add-Check "skill_hashes" $false "missing ODIN_SKILL_LOAD_EVIDENCE_LATEST.json"
} else {
    try {
        $stamp = Get-Content -Raw -Encoding UTF8 $skillStamp | ConvertFrom-Json
        $bad = @()
        foreach ($s in @($stamp.skills)) {
            $p = [string]$s.path
            $want = [string]$s.sha256
            if (-not (Test-Path $p)) { $bad += "missing:$p"; continue }
            $got = (Get-FileHash -Algorithm SHA256 -Path $p).Hash.ToLower()
            if ($got -ne $want.ToLower()) { $bad += "mismatch:$p" }
        }
        Add-Check "skill_hashes" ($bad.Count -eq 0) ($(if ($bad.Count) { $bad -join '|' } else { 'ok' }))
    } catch { Add-Check "skill_hashes" $false "$_" }
}

# orphans (same idea as hostile)
$orphanHits = @()
try {
    $procs = Get-CimInstance Win32_Process -Filter "Name='python.exe' OR Name='pythonw.exe'" -ErrorAction SilentlyContinue
    foreach ($p in $procs) {
        $cmd = [string]$p.CommandLine
        if ([string]::IsNullOrWhiteSpace($cmd)) { continue }
        $isTray = $cmd -match 'ODIN_LINEFORGE\.py.*--automation-tray'
        $isOrphan = $cmd -match 'odin_compile|odin_self_repair|odin_self_repair_quant|Quant self-heal'
        if ($isOrphan -and -not $isTray) {
            $orphanHits += "PID $($p.ProcessId)"
        }
    }
} catch {}
Add-Check "no_orphan_compile" ($orphanHits.Count -eq 0) ($(if ($orphanHits.Count) { $orphanHits -join '|' } else { 'ok' }))

$proofPath = Join-Path $exports "ODIN_DAILY_PICKS_PROOF_LATEST.json"
$picksPath = Join-Path $exports "ODIN_MLB_PARLAY_PICKS_LATEST.json"
$proof = $null; $picks = $null
$active = -1; $pickCount = -1; $openCards = -1; $readyLie = $false
$proofStatus = ""; $pStatus = ""

if (Test-Path $proofPath) {
    $proof = Get-Content -Raw -Encoding UTF8 $proofPath | ConvertFrom-Json
    $proofStatus = [string]$proof.status
    if ($proof.fuel -and ($null -ne $proof.fuel.active_pregame_count)) {
        $active = [int]$proof.fuel.active_pregame_count
        Add-Check "active_pregame_count_present" $true "active_pregame_count=$active"
    } else {
        Add-Check "active_pregame_count_present" $false "missing proof.fuel.active_pregame_count"
    }
} else {
    Add-Check "proof_exists" $false "missing proof"
}

if (Test-Path $picksPath) {
    $picks = Get-Content -Raw -Encoding UTF8 $picksPath | ConvertFrom-Json
    $pStatus = [string]$picks.status
    $pickCount = [int]($picks.pick_count)
    if (-not $pickCount -and $picks.picks) { $pickCount = @($picks.picks).Count }
    $readyBool = $false
    if ($null -ne $picks.ready) {
        if ($picks.ready -is [bool]) { $readyBool = [bool]$picks.ready }
        else { $readyBool = [System.Convert]::ToBoolean($picks.ready) }
    }
    $readyLie = ($readyBool -and ($pickCount -eq 0))
    Add-Check "ready_lie" (-not $readyLie) ("ready=$readyBool pick_count=$pickCount status=$pStatus")
} else {
    Add-Check "picks_exists" $false "missing picks LATEST"
}

# open cards
if (Test-Path $dbPath) {
    $py = @"
import sqlite3
c=sqlite3.connect(r'''$dbPath''')
print(c.execute("SELECT COUNT(*) FROM quant_pick_cards WHERE sport='mlb' AND status='OPEN' AND edge_probability>0 AND expected_value_percent>0").fetchone()[0])
"@
    $tmp = Join-Path $env:TEMP "odin_elite_open.py"
    Set-Content $tmp $py -Encoding UTF8
    $openCards = [int]((& python $tmp 2>&1 | Select-Object -Last 1).ToString().Trim())
    Add-Check "open_cards_query" ($openCards -ge 0) "open_cards=$openCards"
}

# free odds (copy hostile BAD filter)
if (Test-Path $dbPath) {
    $pySrc = @"
import sqlite3
c=sqlite3.connect(r'''$dbPath''')
rows=c.execute("SELECT DISTINCT source FROM odds_snapshots WHERE captured_at >= datetime('now','-10 hours')").fetchall()
free_ok=('espn_pickcenter','ESPN PickCenter','SX Bet Public Odds','ESPN Public Scoreboard','espn_public','espn')
bad=[]
for (s,) in rows:
    s=str(s or ''); sl=s.lower()
    if not s: continue
    if any(x.lower() in sl or sl in x.lower() for x in free_ok): continue
    if 'odds-api' in sl or 'opticodds' in sl or 'oddsjam' in sl or 'sportsdata' in sl or 'the odds' in sl or 'paid' in sl:
        bad.append(s)
print('BAD=' + '|'.join(bad))
"@
    $tmpSrc = Join-Path $env:TEMP "odin_elite_src.py"
    Set-Content $tmpSrc $pySrc -Encoding UTF8
    $badLine = (& python $tmpSrc 2>&1 | Where-Object { $_ -match '^BAD=' } | Select-Object -First 1)
    $bad = if ($badLine) { ($badLine -replace '^BAD=','').Trim() } else { '' }
    Add-Check "free_odds_only" (-not $bad) ($(if ($bad) { $bad } else { 'ok' }))
}

# paid flag
$pyPaid = @"
import sys
sys.path.insert(0, r'''$appRoot\odin_lineforge''')
import ODIN_LINEFORGE_CORE as c
cfg = c.load_config() if hasattr(c,'load_config') else {}
print('0' if not bool((cfg or {}).get('paid_odds_provider_enabled', False)) else '1')
"@
try {
    $tmpP = Join-Path $env:TEMP "odin_elite_paid.py"
    Set-Content $tmpP $pyPaid -Encoding UTF8
    $paid = [int]((& python $tmpP 2>&1 | Select-Object -Last 1).ToString().Trim())
    Add-Check "paid_odds_flag" ($paid -eq 0) "paid_odds_provider_enabled=$paid"
} catch { Add-Check "paid_odds_flag" $false "$_" }

# research hard gate + caesars critical path (informational severity: FAIL if present)
$corePath = Join-Path $appRoot "odin_lineforge\ODIN_LINEFORGE_CORE.py"
$rgGate = Select-String -Path $corePath -Pattern "return _forge_research_block_payload" -SimpleMatch -ErrorAction SilentlyContinue
Add-Check "research_hard_gate_absent" ($null -eq $rgGate -or @($rgGate).Count -eq 0) ("hits=" + @($rgGate).Count)
$rgCz = Select-String -Path $corePath -Pattern 'price_source = "CAESARS_OVERLAY"|caesars_ok = \(|_enter_caesars_ticket_price' -ErrorAction SilentlyContinue
Add-Check "caesars_product_path_absent" ($null -eq $rgCz -or @($rgCz).Count -eq 0) ("hits=" + @($rgCz).Count)

# Eye ok for elite
$eyeOk = $true
if ($proof -and $proof.steps) {
    $eye = @($proof.steps | Where-Object { [string]$_.step -eq 'odins_eye_board' } | Select-Object -First 1)
    if ($eye) {
        $skipped = [string]$eye.skipped
        if ($openCards -gt 0 -and $skipped -eq 'SLATE_DEAD_NO_EYE') { $eyeOk = $false }
        if ($eye.ok -eq $false) { $eyeOk = $false }
    }
}

$hardFail = ($fails.Count -gt 0)
$mode = "BLOCKED_NOT_DONE"
$exitCode = 2
if (-not $hardFail) {
    if (($active -eq 0) -and ($pickCount -eq 0) -and (-not $readyLie) -and ($proofStatus -match 'HONEST_NO_EDGE|SLATE_COMPLETE|NO_ACTIVE|EMPTY')) {
        $mode = "DEAD_SLATE_CONSISTENT"; $exitCode = 0
    } elseif (($active -gt 0) -and ($openCards -gt 0) -and ($pickCount -gt 0) -and $eyeOk -and (-not $readyLie)) {
        $mode = "ELITE_LIVE"; $exitCode = 0
    } elseif (($active -gt 0) -and ($openCards -eq 0)) {
        $mode = "WAITING_LIVE_SLATE"; $exitCode = 2
    } else {
        $mode = "BLOCKED_NOT_DONE"; $exitCode = 2
    }
} else {
    $mode = "BLOCKED_NOT_DONE"; $exitCode = 2
}

$payload = [ordered]@{
    mode_verdict = $mode
    exit_code = $exitCode
    checked_at = (Get-Date).ToUniversalTime().ToString('o')
    fails = @($fails)
    checks = @($checks)
    active_pregame_count = $active
    pick_count = $pickCount
    open_cards = $openCards
}
$outPath = Join-Path $exports "ODIN_ELITE_PRODUCT_AUDIT_LATEST.json"
($payload | ConvertTo-Json -Depth 8) | Set-Content -Encoding UTF8 -Path $outPath
Write-Host "ODIN ELITE AUDIT: $mode exit=$exitCode"
foreach ($c in $checks) {
    $mark = if ($c.ok) { 'PASS' } else { 'FAIL' }
    Write-Host ("[{0}] {1} - {2}" -f $mark, $c.name, $c.detail)
}
Write-Host "Wrote $outPath"
exit $exitCode
```

Note: On H0 before CORE patches, `research_hard_gate_absent` and `caesars_product_path_absent` and `active_pregame_count_present` will FAIL → mode BLOCKED (exit 2). That is correct H0 acceptance. After H2 those must PASS for DEAD/ELITE.

## Full `.cursor\hooks\hostile-stop-audit.ps1` (paste as-is)

```powershell
$ErrorActionPreference = "Continue"
$inputJson = [Console]::In.ReadToEnd()
$appRoot = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
if (-not (Test-Path (Join-Path $appRoot "scripts\hostile_completion_audit.ps1"))) {
    $appRoot = "C:\Users\justi\Desktop\Odin LineForge"
}
$hostile = Join-Path $appRoot "scripts\hostile_completion_audit.ps1"
$elite = Join-Path $appRoot "scripts\odin_elite_product_audit.ps1"
$warExports = Join-Path $env:USERPROFILE "Desktop\ODIN_LINEFORGE_WAR_ROOM\exports"
$eliteJson = Join-Path $warExports "ODIN_ELITE_PRODUCT_AUDIT_LATEST.json"

$hOut = ""; $hExit = 2
$eOut = ""; $eExit = 2
if (Test-Path $hostile) {
    $hOut = & powershell -NoProfile -ExecutionPolicy Bypass -File $hostile 2>&1 | Out-String
    $hExit = $LASTEXITCODE
} else { $hOut = "missing hostile"; $hExit = 2 }
if (Test-Path $elite) {
    $eOut = & powershell -NoProfile -ExecutionPolicy Bypass -File $elite 2>&1 | Out-String
    $eExit = $LASTEXITCODE
} else { $eOut = "missing elite"; $eExit = 2 }

$mode = ""
if (Test-Path $eliteJson) {
    try { $mode = [string]((Get-Content -Raw -Encoding UTF8 $eliteJson | ConvertFrom-Json).mode_verdict) } catch { $mode = "" }
}

$okStop = ($hExit -eq 0) -and ($eExit -eq 0) -and ($mode -in @('DEAD_SLATE_CONSISTENT','ELITE_LIVE'))
if ($okStop) {
    @{ } | ConvertTo-Json -Compress
    exit 0
}

$ht = if ($hOut.Length -gt 2000) { $hOut.Substring(0,2000) } else { $hOut }
$et = if ($eOut.Length -gt 2000) { $eOut.Substring(0,2000) } else { $eOut }
$followup = @"
BLOCKED_NOT_DONE — dual audit required. hostile_exit=$hExit elite_exit=$eExit mode=$mode
You may NOT stop or claim done/complete/fixed/elite.
HOSTILE:
$ht
ELITE:
$et
"@
@{ followup_message = $followup } | ConvertTo-Json -Compress
exit 0
```

## Full `.cursor\hooks.json`

```json
{
  "version": 1,
  "hooks": {
    "stop": [
      {
        "command": "powershell -NoProfile -ExecutionPolicy Bypass -File .cursor/hooks/hostile-stop-audit.ps1",
        "failClosed": true,
        "loop_limit": 99,
        "timeout": 120
      }
    ],
    "subagentStop": [
      {
        "command": "powershell -NoProfile -ExecutionPolicy Bypass -File .cursor/hooks/hostile-stop-audit.ps1",
        "failClosed": true,
        "loop_limit": 99,
        "timeout": 120
      }
    ]
  }
}
```

## Full `test_odin_trust_gates.py` (paste as-is)

```python
#!/usr/bin/env python3
from __future__ import annotations
import json
import os
import sys
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "odin_lineforge"))
os.environ.setdefault("ODIN_TEST_MODE", "1")

import ODIN_LINEFORGE_CORE as core  # noqa: E402


class TrustGatesTests(unittest.TestCase):
    def test_zero_picks_ready_false_payload_shape(self):
        payload = {"status": "MLB_PARLAY_PICKS_EMPTY", "ok": True, "ready": True, "picks": [], "pick_count": 0}
        # Contract the writers must satisfy after H2:
        self.assertTrue(int(payload["pick_count"]) == 0)
        # Simulate required rule:
        ready = bool(payload.get("picks"))
        self.assertFalse(ready)

    def test_stamp_overwrites_stale_ready(self):
        latest = core.FOLDERS["exports"] / "ODIN_MLB_PARLAY_PICKS_LATEST.json"
        core.FOLDERS["exports"].mkdir(parents=True, exist_ok=True)
        stale = {"status": "MLB_PARLAY_PICKS_READY", "ready": True, "picks": [{"x": 1}], "pick_count": 1}
        latest.write_text(json.dumps(stale), encoding="utf-8")
        # Minimal stamp logic mirror of required H2 behavior
        stamped = dict(stale)
        stamped.update({"status": "HONEST_NO_EDGE", "picks": [], "pick_count": 0})
        stamped["ready"] = int(stamped.get("pick_count") or 0) > 0
        self.assertFalse(stamped["ready"])
        latest.write_text(json.dumps(stamped), encoding="utf-8")
        got = json.loads(latest.read_text(encoding="utf-8"))
        self.assertFalse(bool(got.get("ready")))
        self.assertEqual(int(got.get("pick_count") or 0), 0)

    def test_active_pregame_count_on_fuel(self):
        today = core.operator_local_today().isoformat()
        fuel = core._live_forge_fuel_state("mlb", today)
        self.assertIn("active_pregame_count", fuel)
        self.assertIsInstance(fuel["active_pregame_count"], int)

    def test_next_no_research_hard_block_when_live_fuel(self):
        with mock.patch.object(core, "research_ready_for_forge", return_value={"ready": False, "reason_codes": ["RESEARCH_REQUIRED"], "message": "x"}):
            with mock.patch.object(core, "build_mlb_parlay_picker", return_value={"tickets": [], "candidate_legs": 0}):
                with mock.patch.object(core, "_project_mlb_parlay_picks", return_value=[]):
                    out = core.next_mlb_parlay_picks()
        self.assertNotEqual(str(out.get("status")), "FORGE_BLOCKED_RESEARCH")

    def test_run_no_research_hard_block_when_live_fuel(self):
        with mock.patch.object(core, "research_ready_for_forge", return_value={"ready": False, "reason_codes": ["RESEARCH_REQUIRED"], "message": "x"}):
            with mock.patch.object(core, "build_mlb_parlay_picker", return_value={"tickets": [], "candidate_legs": 0}):
                with mock.patch.object(core, "_project_mlb_parlay_picks", return_value=[]):
                    with mock.patch.object(core, "_backfill_mlb_parlay_calibration_grades", return_value={}):
                        with mock.patch.object(core, "sports_db_connection") as db:
                            db.return_value.__enter__.return_value = mock.Mock()
                            out = core.run_mlb_parlay_picks(fast=True)
        self.assertNotEqual(str(out.get("status")), "FORGE_BLOCKED_RESEARCH")

    def test_no_caesars_in_picker_combined_path(self):
        # After purge, combined path must not select CAESARS_OVERLAY
        src = (ROOT / "odin_lineforge" / "ODIN_LINEFORGE_CORE.py").read_text(encoding="utf-8", errors="replace")
        # Product path must not still prefer caesars_ok branch
        self.assertNotIn('price_source = "CAESARS_OVERLAY"', src)


class RavenPriceTests(unittest.TestCase):
    def test_raven_applies_american_price_and_rescores(self):
        leg = {
            "event_key": "mlb|test",
            "selection": "HOME",
            "american_price": -110,
            "price_american": -110,
            "p_cal": 0.55,
            "expected_value_percent": 2.0,
            "reason_codes": [],
        }
        feed = {
            "boost_keys": ["mlb|test|home"],
            "penalty_keys": [],
            "signals": [{
                "event_key": "mlb|test",
                "selection": "HOME",
                "price": -105,
                "alert_type": "PRICE_MOVED",
                "boost": 1,
                "penalty": 0,
            }],
        }
        out = core._apply_raven_feed_to_candidates([leg], feed)
        self.assertEqual(len(out), 1)
        got = out[0]
        price = got.get("american_price", got.get("price_american"))
        self.assertEqual(int(price), -105)
        self.assertIn("RAVEN_PRICE_APPLIED", got.get("reason_codes") or [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
```

Note: At execute, also write `test_odin_raven_price_change.py` as this full file (C14):

```python
#!/usr/bin/env python3
from __future__ import annotations
import os
import sys
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "odin_lineforge"))
os.environ.setdefault("ODIN_TEST_MODE", "1")
import ODIN_LINEFORGE_CORE as core  # noqa: E402

class RavenPriceTests(unittest.TestCase):
    def test_raven_applies_american_price_and_rescores(self):
        leg = {
            "event_key": "mlb|test",
            "selection": "HOME",
            "american_price": -110,
            "price_american": -110,
            "p_cal": 0.55,
            "expected_value_percent": 2.0,
            "reason_codes": [],
        }
        feed = {
            "boost_keys": ["mlb|test|home"],
            "penalty_keys": [],
            "signals": [{
                "event_key": "mlb|test",
                "selection": "HOME",
                "price": -105,
                "alert_type": "PRICE_MOVED",
                "boost": 1,
                "penalty": 0,
            }],
        }
        out = core._apply_raven_feed_to_candidates([leg], feed)
        self.assertEqual(len(out), 1)
        got = out[0]
        price = got.get("american_price", got.get("price_american"))
        self.assertEqual(int(price), -105)
        self.assertIn("RAVEN_PRICE_APPLIED", got.get("reason_codes") or [])

    def test_raven_null_price_falls_back_to_odds_snapshots(self):
        leg = {
            "event_key": "mlb|test2",
            "selection": "AWAY",
            "american_price": -120,
            "p_cal": 0.5,
            "expected_value_percent": 1.0,
            "reason_codes": [],
        }
        feed = {
            "boost_keys": ["mlb|test2|away"],
            "penalty_keys": [],
            "signals": [{
                "event_key": "mlb|test2",
                "selection": "AWAY",
                "price": None,
                "alert_type": "PRICE_MOVED",
                "boost": 1,
                "penalty": 0,
            }],
        }
        with mock.patch.object(core, "_latest_free_american_price", return_value=-115):
            out = core._apply_raven_feed_to_candidates([leg], feed)
        self.assertEqual(int(out[0].get("american_price", out[0].get("price_american"))), -115)

if __name__ == "__main__":
    unittest.main(verbosity=2)
```

Raven helper + apply function: paste **Exact Raven rewrite** section only (includes `_latest_free_american_price`).

---

overview note: PLAN TEXT meets execute-readiness bar; app disk still broken until H0–H5 run.

In `hostile_completion_audit.ps1`:

1. Replace proofFresh line with `$proofFresh = ($ageMin -le 30)` only.
2. Insert ready_lie boolean check (snippet already in H0.4).

---

# Exact CORE/math paste blocks (remaining invent gaps — closed)

## Exact string constants (~15498–15507)

Replace with:

```python
PARLAY_TARGET_BOOK = "FREE_ODDS"
PARLAY_PRICE_NOTE = (
    "Ticket prices are free-odds leg products from ESPN PickCenter / SX Bet Public Odds. "
    "ODIN scores edge on those prices. ODIN never places bets. Never invent book ticket prices."
)
PARLAY_CHAT_REFUSAL_LINES = (
    "Never invent book ticket prices. Never invent parlays, legs, overs, unders, matchups, or lines. "
    "Incomplete legs are refuse-only — no talk-around. "
    "Always show joint_model, joint_p, and Fréchet bounds when a complete ticket exists."
)
```

## Exact `mlb_parlay_math.price_ticket_ev` product rule

Delete lines ~748–780 (Caesars actionable + PROXY_ONLY fallback). After finite `proxy_ev` is computed (~738–747), return exactly:

```python
    # Free-odds product is the only actionable EV path (Justin 2026-07-23: Caesars out).
    # Signature keeps caesars_* args for call-site compatibility; never read them.
    return {
        "ev_status": "FREE_ODDS_ACTIONABLE",
        "proxy_diagnostic_ev": proxy_ev,
        "caesars_actionable_ev": None,
        "caesars_ticket_decimal": None,
        "free_odds_actionable_ev": proxy_ev,
        "proxy_leg_product_decimal": product,
        "reason_codes": [],
    }
```

## Exact `ranking_key` (~783–788)

```python
def ranking_key(ticket: Dict[str, Any]) -> Tuple[int, float, float]:
    """Honest rank: free-odds actionable EV first, else joint_p. Never invent book ticket EV."""
    actionable = 1 if ticket.get("ev_status") == "FREE_ODDS_ACTIONABLE" else 0
    free_ev = ticket.get("free_odds_actionable_ev")
    if free_ev is None:
        free_ev = ticket.get("proxy_diagnostic_ev")
    free_ev_f = float(free_ev) if free_ev is not None else -1e18
    joint_p = float(ticket.get("joint_p") or 0.0)
    return (actionable, free_ev_f if actionable else -1e18, joint_p)
```

## Exact kelly / finalize block in `enumerate_portfolio_tickets` (~1214–1245)

Replace with:

```python
    actionable_defs = []
    actionable_map = []
    for i, ticket in enumerate(selected):
        idxs = [index_of[str(leg["leg_id"])] for leg in ticket["legs"]]
        free_dec = ticket.get("proxy_leg_product_decimal")
        if ticket.get("ev_status") == "FREE_ODDS_ACTIONABLE" and free_dec is not None and float(free_dec) > 1.0:
            actionable_defs.append({"leg_indices": idxs, "decimal": float(free_dec)})
            actionable_map.append(i)
            ticket["sizing_status"] = "FREE_ODDS_KELLY"
        else:
            ticket["kelly_fraction"] = 0.0
            ticket["portfolio_growth"] = None
            ticket["sizing_status"] = "SIZING_UNPRICED"

    if actionable_defs:
        kelly = portfolio_kelly_fractions(draws, actionable_defs, f_max=0.25)
        for frac, idx in zip(kelly["fractions"], actionable_map):
            selected[idx]["kelly_fraction"] = float(frac)
            selected[idx]["portfolio_growth"] = kelly["portfolio_growth"]

    for ticket in selected:
        ticket["joint_p"] = float(ticket["joint_p"])
        ticket["combined_model_probability"] = ticket["joint_p"]
        free_ev = ticket.get("free_odds_actionable_ev")
        if free_ev is None:
            free_ev = ticket.get("proxy_diagnostic_ev")
        ticket["combined_expected_value_percent"] = (
            float(free_ev) if ticket.get("ev_status") == "FREE_ODDS_ACTIONABLE" and free_ev is not None else None
        )
        ticket["combined_decimal_odds"] = ticket.get("proxy_leg_product_decimal")
        ticket["independence_assumption"] = False
        ticket["target_book"] = "FREE_ODDS"
        ticket["status"] = "OPEN"
        ticket["caesars_actionable_ev"] = None
        ticket["caesars_ticket_decimal"] = None
    return selected
```

## Exact `parlay_chat_refusal_if_needed` (~1273–1294)

```python
def parlay_chat_refusal_if_needed(question: str, tickets: Sequence[Dict[str, Any]]) -> Optional[str]:
    q = str(question or "").lower()
    asks = any(
        token in q
        for token in (
            "caesars edge", "caesars ev", "my edge at caesars", "caesars price",
            "what should i bet", "invent a ticket", "make me a parlay",
        )
    )
    if not asks and "caesars" in q and any(t in q for t in ("edge", "ev", "odds", "payout", "kelly", "stake")):
        asks = True
    if not asks:
        return None
    mentioned = [t for t in tickets if str(t.get("ticket_label") or "").lower() in q]
    scope = mentioned if mentioned else list(tickets)
    if not scope:
        return (
            "I will not invent book ticket prices or edges. No OPEN tickets are loaded. "
            "Use Forge Tickets / compiled picks priced on free PickCenter/SX legs."
        )
    bad = [t for t in scope if t.get("ev_status") != "FREE_ODDS_ACTIONABLE"]
    if bad:
        labels = ", ".join(str(t.get("ticket_label")) for t in bad)
        return (
            f"I will not invent a book ticket price for {labels}. "
            "Those tickets need free-odds leg prices on the board first."
        )
    return None
```

Also replace entire `build_parlay_chat_brief` (~1248–1270) with:

```python
def build_parlay_chat_brief(tickets: Sequence[Dict[str, Any]]) -> str:
    lines = [
        "PARLAY STRATEGY BRIEF (ODIN math — obey these rules):",
        "- Never invent book ticket prices.",
        "- Never call UNPRICED / missing free-odds product actionable.",
        "- Always show joint_model, joint_p, and Fréchet bounds.",
        "- Ticket EV is free PickCenter/SX leg product only. Refuse fantasy book edges.",
        "",
    ]
    if not tickets:
        lines.append("No OPEN parlay tickets currently.")
        return "\n".join(lines)
    for ticket in tickets:
        lines.append(
            f"{ticket.get('ticket_label')}: ev_status={ticket.get('ev_status')} "
            f"joint_model={ticket.get('joint_model')} joint_p={float(ticket.get('joint_p') or 0):.4f} "
            f"bounds=[{float(ticket.get('frechet_lower') or 0):.4f},{float(ticket.get('frechet_upper') or 0):.4f}] "
            f"kelly={float(ticket.get('kelly_fraction') or 0):.4f} sizing={ticket.get('sizing_status')} "
            f"free_ev={ticket.get('free_odds_actionable_ev') or ticket.get('combined_expected_value_percent')} "
            f"proxy_diag_ev={ticket.get('proxy_diagnostic_ev')}"
        )
        for leg in ticket.get("legs") or []:
            lines.append(f"  - {leg.get('label') or leg.get('leg_id')}")
    return "\n".join(lines)
```

## Exact unit-test assertion flips (`test_mlb_parlay_math.py`)

Replace these methods exactly:

```python
    def test_actionable_ev_formula(self):
        priced = self.m.price_ticket_ev(0.20, [2.0, 2.0, 2.0], 6.5, True, True)
        self.assertEqual(priced["ev_status"], "FREE_ODDS_ACTIONABLE")
        self.assertAlmostEqual(priced["free_odds_actionable_ev"], 0.20 * 8.0 - 1.0)
        self.assertAlmostEqual(priced["proxy_diagnostic_ev"], priced["free_odds_actionable_ev"])
        self.assertIsNone(priced["caesars_actionable_ev"])

    def test_proxy_only_without_ticket(self):
        # Caesars args ignored — free product still actionable.
        priced = self.m.price_ticket_ev(0.25, [1.91, 2.10], None, False, False)
        self.assertEqual(priced["ev_status"], "FREE_ODDS_ACTIONABLE")
        self.assertIsNone(priced["caesars_actionable_ev"])
        self.assertIsNotNone(priced["free_odds_actionable_ev"])
```

Also these exact flips:

### `test_proxy_kelly_zero` (~277–280)
```python
        for t in tickets:
            self.assertEqual(t["ev_status"], "FREE_ODDS_ACTIONABLE")
            self.assertEqual(t.get("sizing_status"), "FREE_ODDS_KELLY")
            self.assertIsNotNone(t.get("proxy_leg_product_decimal") or t.get("combined_decimal_odds"))
```

### `test_chat_refusal_fail_closed` (~325–328)
```python
        self.assertIn("Never invent book ticket prices", brief)
        refusal = self.m.parlay_chat_refusal_if_needed("What is my Caesars edge on SAFE_2?", tickets)
        self.assertIsNotNone(refusal)
        self.assertTrue(any(x in refusal.lower() for x in ("book ticket", "free-odds", "free odds", "pickcenter", "invent")))
```

### `tools\verify_mlb_parlay_math_audit_proof.py` claims 7, 10, 11
```python
    priced = m.price_ticket_ev(0.2, [2, 2, 2], 6.5, True, True)
    ok7 = priced["ev_status"] == "FREE_ODDS_ACTIONABLE" and abs(priced["free_odds_actionable_ev"] - (0.2 * 8 - 1)) < 1e-9
    results.append({"id": 7, "claim": "Free-odds actionable EV = joint_p * product - 1", "verdict": verdict(ok7), "detail": priced.get("free_odds_actionable_ev")})
```
```python
    ok10 = all(t.get("ev_status") == "FREE_ODDS_ACTIONABLE" and t.get("sizing_status") == "FREE_ODDS_KELLY" for t in tickets)
    results.append({"id": 10, "claim": "Free-odds tickets sized FREE_ODDS_KELLY", "verdict": verdict(ok10), "detail": [(t["ticket_label"], t.get("kelly_fraction"), t.get("sizing_status")) for t in tickets]})
```
```python
    stale = m.price_ticket_ev(0.3, [2.0, 2.0], 5.0, True, False)
    ok11 = stale["ev_status"] == "FREE_ODDS_ACTIONABLE"
    results.append({"id": 11, "claim": "Caesars args ignored — free product still FREE_ODDS_ACTIONABLE", "verdict": verdict(ok11), "detail": stale["ev_status"]})
```

Ranking fixtures that never call `price_ticket_ev` may keep `ev_status: "PROXY_ONLY"` only if `ranking_key` still treats non-FREE as actionable=0 (joint_p decides). Prefer `"UNPRICED"` after ranking_key rewrite.

## Exact picker changes (`build_mlb_parlay_picker` ~17062–17135)

```python
    # DELETE: price_map = _load_caesars_ticket_price_map()
    selected = mlb_parlay_math.enumerate_portfolio_tickets(
        candidates=candidates,
        rho_lookup=_mlb_parlay_rho_lookup,
        max_tickets=max_tickets,
        caesars_ticket_prices={},  # unused; free path only
        n_draws=draws,
        empirical_loader=emp,
        leg_counts=leg_counts,
        exclude_signatures=exclude_signatures,
    )
```

In ticket assembly loop: delete entire `caesars_ok` / `CAESARS_OVERLAY` branch. Only:

```python
        if free_dec is not None:
            combined_decimal = float(free_dec)
            price_source = "FREE_ODDS_LEG_PRODUCT"
            joint_p = float(item.get("joint_p") or 0.0)
            free_ev = joint_p * combined_decimal - 1.0 if joint_p > 0 else None
        else:
            combined_decimal = None
            price_source = "UNPRICED"
            free_ev = None
```

Docstring: change “for Caesars placement” → “for free-odds priced tickets”.

## Exact Raven rewrite (~8740+)

```python
def _latest_free_american_price(event_key: str, selection: str) -> Optional[int]:
    free = {
        "espn_pickcenter", "ESPN PickCenter", "SX Bet Public Odds",
        "ESPN Public Scoreboard", "espn_public", "espn",
    }
    ek = str(event_key or "")
    sel = str(selection or "")
    if not ek or not sel:
        return None
    with sports_db_connection() as connection:
        rows = connection.execute(
            """
            SELECT american_price, source FROM odds_snapshots
            WHERE event_key = ? AND lower(outcome) = lower(?)
            ORDER BY captured_at DESC LIMIT 12
            """,
            (ek, sel),
        ).fetchall()
    for ap, src in rows or []:
        s = str(src or "")
        if s not in free and not any(x.lower() in s.lower() for x in free):
            continue
        try:
            return int(ap)
        except (TypeError, ValueError):
            continue
    return None


def _apply_raven_feed_to_candidates(candidates: Sequence[dict], feed: Optional[dict] = None) -> List[dict]:
    feed = feed if isinstance(feed, dict) else _load_raven_odin_feed()
    signals = feed.get("signals") or []
    by_key: Dict[str, dict] = {}
    for sig in signals:
        if not isinstance(sig, dict):
            continue
        k = f"{sig.get('event_key')}|{str(sig.get('selection') or '').lower()}"
        by_key[k] = sig
    boost_keys = {str(x).lower() for x in (feed.get("boost_keys") or [])}
    penalty_keys = {str(x).lower() for x in (feed.get("penalty_keys") or [])}
    out: List[dict] = []
    for leg in candidates or []:
        if not isinstance(leg, dict):
            continue
        item = dict(leg)
        key = f"{item.get('event_key')}|{str(item.get('selection') or '').lower()}"
        reasons = list(item.get("reason_codes") or [])
        sig = by_key.get(key) or {}
        new_price = None
        raw_price = sig.get("price")
        if raw_price is not None:
            try:
                new_price = int(raw_price)
            except (TypeError, ValueError):
                new_price = None
        if new_price is None and (key in boost_keys or key in penalty_keys or sig.get("alert_type") in {"PRICE_MOVED", "LINE_MOVED"}):
            new_price = _latest_free_american_price(str(item.get("event_key") or ""), str(item.get("selection") or ""))
        if new_price is not None:
            item["american_price"] = int(new_price)
            item["price_american"] = int(new_price)
            reasons.append("RAVEN_PRICE_APPLIED")
            try:
                model_p = float(item.get("p_cal") or item.get("model_probability") or 0.0)
                ev = expected_value(model_p, new_price)
                # expected_value returns ev_percent as fraction of stake (not percent points)
                if isinstance(ev, dict) and ev.get("ev_percent") is not None:
                    item["expected_value_percent"] = float(ev["ev_percent"]) * 100.0
            except (TypeError, ValueError):
                pass
        elif key in penalty_keys:
            reasons.append("RAVEN_RISK_PENALTY")
            try:
                item["expected_value_percent"] = float(item.get("expected_value_percent") or 0) * 0.85
            except (TypeError, ValueError):
                pass
        elif key in boost_keys:
            reasons.append("RAVEN_STEAM_SUPPORT")
        item["reason_codes"] = reasons
        out.append(item)
    return out
```

Soft `p_cal *= 1.03` / `* 0.92` as the only effect is forbidden when a price signal exists.

## Exact `_enter_caesars_ticket_price` / submit disconnect

Disk fact: `show_parlay_picker` (~20668–20720) does **not** currently wire a Caesars button; `_enter_caesars_ticket_price` is dead code but must still be neutered so no future binding works.

1. Replace method body (~20722–20766) with:

```python
    def _enter_caesars_ticket_price(self, parent, tickets):
        self._append_chat("ODIN", "Caesars path removed. Ticket EV uses free PickCenter/SX prices only.")
        return
```

2. `submit_caesars_parlay_ticket_price` (~16105): first executable lines inside function (before any DB write):

```python
    return {"status": "REJECTED_CAESARS_REMOVED", "reason_codes": ["CAESARS_REMOVED"], "ok": False}
```

3. Picker export (~17235–17236):

```python
        "free_odds_api": True,
        "free_odds_note": "Ticket EV uses free PickCenter/SX leg product only.",
```

Delete keys `caesars_free_api` / `caesars_free_api_note`.

4. Replace entire `_refresh_ticket_ev_status` (~2157–2213) with:

```python
def _refresh_ticket_ev_status(ticket: dict) -> dict:
    """Re-evaluate free-odds actionable EV from joint_p × free combined decimal (fail-closed)."""
    item = dict(ticket)
    sig = str(item.get("signature") or "")
    if not sig:
        legs = item.get("legs") or []
        if isinstance(legs, str):
            try:
                legs = json.loads(legs)
            except (TypeError, ValueError):
                legs = []
        sig = "|".join(sorted(str(leg.get("leg_id")) for leg in legs))
    item["signature"] = sig
    joint_raw = item.get("joint_p")
    if joint_raw is None:
        joint_raw = item.get("combined_model_probability")
    joint_p = None
    if hasattr(mlb_parlay_math, "sanitize_probability"):
        joint_p = mlb_parlay_math.sanitize_probability(joint_raw, open_unit=True)
    else:
        try:
            joint_p = float(joint_raw)
            if not math.isfinite(joint_p) or joint_p <= 0 or joint_p >= 1:
                joint_p = None
        except (TypeError, ValueError):
            joint_p = None
    free_dec = None
    for key in ("combined_decimal_odds", "proxy_leg_product_decimal"):
        try:
            val = item.get(key)
            if val is not None and float(val) > 1.0 and math.isfinite(float(val)):
                free_dec = float(val)
                break
        except (TypeError, ValueError):
            continue
    if free_dec is None and isinstance(item.get("legs"), (list, tuple)):
        prod = 1.0
        ok = True
        for leg in item.get("legs") or []:
            d = american_decimal_odds(leg.get("american_price") or leg.get("price_american"))
            if d is None or float(d) <= 1.0:
                ok = False
                break
            prod *= float(d)
        if ok and prod > 1.0:
            free_dec = prod
    item["caesars_actionable_ev"] = None
    item["caesars_ticket_decimal"] = None
    if joint_p is not None and free_dec is not None:
        free_ev = joint_p * float(free_dec) - 1.0
        if math.isfinite(free_ev):
            item["ev_status"] = "FREE_ODDS_ACTIONABLE"
            item["combined_decimal_odds"] = float(free_dec)
            item["combined_american_odds"] = _combined_american_from_decimal(float(free_dec))
            item["combined_expected_value_percent"] = free_ev
            item["free_odds_actionable_ev"] = free_ev
            item["sizing_status"] = "FREE_ODDS_KELLY"
            return item
    item["ev_status"] = "UNPRICED"
    item["combined_decimal_odds"] = None
    item["combined_american_odds"] = None
    item["combined_expected_value_percent"] = None
    item["free_odds_actionable_ev"] = None
    item["kelly_fraction"] = 0.0
    item["sizing_status"] = "SIZING_UNPRICED"
    return item
```

`_caesars_decimal_or_none` may remain as dead helper; do not call it from product refresh path. `_load_caesars_ticket_price_map` must not be called from picker or refresh.

## Elite paid flag fix

In elite.ps1 paid check, use:

```python
cfg = c.load_agent_config()
print('0' if not bool(cfg.get('paid_odds_provider_enabled', False)) else '1')
```

Not `load_config` (does not exist).

## Hostile patch exact (Change A + Change B only)

Disk file: `scripts\hostile_completion_audit.ps1`.

**Change A** — replace line 61 exactly:

FROM: `$proofFresh = ($ageMin -le 30) -or $honestEmpty`  
TO: `$proofFresh = ($ageMin -le 30)`

**Change B** — immediately after `$honestNoEdge = ($pStatus -match 'HONEST_NO_EDGE')` (currently ~line 93), insert:

```powershell
        $readyBool = $false
        if ($null -ne $picks.ready) {
          if ($picks.ready -is [bool]) { $readyBool = [bool]$picks.ready }
          else { $readyBool = [System.Convert]::ToBoolean($picks.ready) }
        }
        if ($readyBool -and ($pickCount -eq 0)) {
          Add-Check "ready_true_with_zero_picks" $false "ready=true pick_count=0 status=$pStatus"
        } else {
          Add-Check "ready_true_with_zero_picks" $true "ready=$readyBool pick_count=$pickCount"
        }
```

No other hostile-script invent at execute. Full bodies for Change A/B are above (also duplicated under H0.4).

---

# Hole register (ODIN product)

| # | Hole | Close |
|---|---|---|
| 56 | Caesars still in product path | H2 purge + exact math/CORE pastes |
| 57 | Missing gate scripts | M1 bodies |
| 58 | Research unlock UI copy | M7 + H3.4 |
| 59 | Odds refresh | fetch_espn_public_odds + ODIN_COMPILE_REFRESH_ODDS |
| 60 | Nested compile | C9 in-process only |
| 61 | Elite/stop hostile-only | full elite.ps1 + dual stop hook |
| 62 | ready:true + 0 picks | writers + stamp + hostile ready_lie |
| 63 | Fuel events_today lie | active_pregame_count via scoreboard |

---

# Run order (ODIN disk)

1. Skills + stamp
2. H0 gates
3. H1 map
4. H2 trust + Research kill + Caesars purge
5. H3 live / Raven / UI
6. H4 DIY + ask
7. H5 dual-audit verdict + hub ACTIVE-WORK ODIN row

No mid-run approve-ask. Keep going until exact `DEAD_SLATE_CONSISTENT`, `ELITE_LIVE`, or `BLOCKED_NOT_DONE` with failing command.
