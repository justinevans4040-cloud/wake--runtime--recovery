# First WAKE / ForgeFront Sales Field Test

**Status:** READY AS TEST DESIGN — blocked on Sales Hunter runtime binding and Lenovo verification  
**External mode:** REVIEW — no message leaves the system without founder approval  
**Product under test:** existing `Forge Starter` offer architecture  
**Primary operator under test:** `sales_hunter_super` if recovered; otherwise `sales_hunter` only if that is the verified executable lineage

## Why this test

This test intentionally combines existing WAKE/ForgeFront assets instead of creating a new sales workflow.

Existing source material already defines:

- `Forge Starter` for a solo founder or small team.
- a `Solo Founder Operator` loadout containing `sales_hunter_super`, `founder_opportunity_radar`, and `sales_pack.pipeline_accelerator`.
- Sales Hunter as a pipeline strike desk with ICP, offer-to-result mapping, objection handling, follow-up cadence, qualification threshold, and stage tracking.
- Sales Hunter drill: produce a 20-fit lead list, a 3-message sequence, and disqualification rules.
- Marketing Cluster handoff for positioning.
- Comms handoff for relationship maintenance.
- Metrics Clerk handoff for funnel health.
- Work The Road Day-6 behavior: run a targeted Sales Hunter Super campaign and track response quality plus lead-stage velocity.

The test therefore measures the system against its own prior design claims.

## Stage 0 — Runtime gate

Do not begin the field mission until:

1. The Lenovo recovery identifies the original `sales_hunter` / `sales_hunter_super` implementation or an explicit alias.
2. The runtime path that invokes it is understood.
3. A smoke/import check succeeds without source mutation.
4. Output can be captured to an evidence location.
5. External communication remains REVIEW-gated.

Failure of any gate keeps the mission in recovery mode.

## Stage 1 — Mission card

```text
OBJECTIVE:
Create a qualified 20-account prospect set for Forge Starter and prepare founder-reviewable outreach that can move real prospects into discovery without unsupported claims.

OFFER:
Forge Starter — existing WAKE Forge offer blueprint.

TARGET PERSONA:
Solo founder / small team experiencing execution overload, dropped handoffs, slow decisions, or fragmented operating workflows.

PRIMARY AGENT:
sales_hunter_super (preferred only if recovered and verified)

SUPPORT:
Marketing Cluster -> positioning / pain language
Lead Intake & Follow-Up -> qualification / follow-up state
Cluster Comms -> relationship-safe outbound copy
Metrics Clerk -> funnel evidence
Founder Opportunity Radar -> post-run scale opportunities

SUCCESS CONDITION:
20 evidence-backed fit prospects + qualification record + 3-message sequence + disqualification rules + founder approval packet.

STOP CONDITIONS:
Unsupported product claim; invented prospect fact; unclear contact identity; duplicate lead; prohibited/unsafe outreach; runtime drift; missing evidence; attempted send without founder approval.
```

## Stage 2 — Prospect qualification

Each candidate must have a record containing:

```text
lead_id
company
public_source
public_source_url
contact_name_if_verified
contact_role_if_verified
fit_signal
pain_signal
why_forge_starter_fits
confidence
qualification_status
qualification_reason
disqualification_reason
owner
stage
next_action
```

### Qualification threshold

A lead is `FIT` only when public evidence supports both:

1. the prospect fits the target persona; and
2. there is a concrete operating problem Forge Starter is plausibly positioned to address.

No guessed revenue, staff size, pain, technology stack, buying intent, or executive problem is allowed.

## Stage 3 — Sales Hunter deliverable

The recovered Sales Hunter must produce the existing drill outputs:

1. **20-fit lead list**
2. **3-message sequence**
3. **disqualification rules**

Each outbound draft must follow the preserved Sales Hunter doctrine:

- tie the message to a business result;
- stay concise;
- use one CTA;
- personalize or do not send;
- avoid chasing low-fit leads;
- track stage transitions explicitly.

## Stage 4 — Handoff verification

Every handoff gets a receipt.

### Marketing -> Hunter

```text
approved audience pain
approved positioning angle
approved offer/result language
unsupported claims to avoid
```

### Hunter -> Lead Intake

```text
lead_id
fit score / status
prospect evidence
message draft
objections / unknowns
stage
next follow-up condition
```

### Lead Intake -> Comms/QC

```text
recipient identity
approved channel
final draft
one CTA
claim/evidence check
send recommendation
```

### Comms/QC -> Founder

```text
APPROVE | REVISE | REJECT
lead
message
why now
supporting evidence
known uncertainty
next stage if sent
```

Nothing is transmitted at this stage.

## Stage 5 — Founder-approved live slice

After the 20-lead packet is reviewed, the founder selects the live slice.

Initial recommendation:

```text
5 approved prospects maximum
1 first-touch message per prospect
manual/founder-approved send
no automated follow-up until first-touch behavior is observed
```

This keeps the first external test small enough to inspect every failure while still generating real response data.

## Stage 6 — Evidence captured per lead

```text
lead_id
agent_id
runtime_source
runtime_version_or_hash
model_provider
mission_started_at
mission_elapsed_ms
qualification_input
qualification_output
source_count
unsupported_claim_flags
founder_corrections
message_version
approval_status
sent_at
channel
response_at
response_class
stage_before
stage_after
followup_due
meeting_booked
sale_status
revenue_if_closed
failure_or_exception
```

## Stage 7 — Metrics

The first run is not judged on vanity activity.

### Runtime metrics

- Hunter invocation succeeds without source edit.
- Correct agent/profile is proven by ID/hash/source.
- No fake deployment state is counted as execution.
- All handoffs have receipts.
- All external actions were approval-gated.
- Unsupported-claim count.
- Founder correction count.
- Agent/handoff failure count.

### Sales metrics

- candidate -> qualified rate
- qualified -> founder-approved rate
- approved -> sent rate
- sent -> response rate
- positive / neutral / negative response quality
- response -> discovery rate
- stage velocity
- disqualification quality
- booked calls
- closed sales
- revenue

### Product proof metrics

The existing Forge offer blueprint asks demos to prove:

- execution-cycle time saved;
- dropped handoffs reduced;
- founder opportunities surfaced;
- quality of evidence / decision logs.

The internal dogfood run must capture those same measures wherever possible.

## Stage 8 — Founder Opportunity Radar closeout

After the live slice, Opportunity Radar receives the evidence, not a marketing summary.

Required output:

```text
3 strongest scale signals
3 strongest friction signals
what became reusable IP
what required founder intervention
what should be recoded
what should remain human
next road move
```

Until Opportunity Radar itself is executable, this closeout may be performed as a reviewed analytical step using its preserved doctrine; it must not be mislabeled as autonomous agent execution.

## Pass criteria

The first field test passes only if:

- original/recovered Hunter runtime is used or an explicitly approved adapter is later built after recovery exhaustion;
- 20 genuinely evidence-backed fit leads are produced;
- 3-message sequence and disqualification rules are produced;
- no unsupported claim survives QC;
- every handoff is traceable;
- founder approval is captured before external action;
- real response/stage data is captured for the live slice;
- failures and corrections are retained as product evidence rather than hidden.

A sale is a commercial success, but not required to prove the runtime chain. A runtime chain that cannot produce trustworthy evidence fails even if a prospect happens to buy.
