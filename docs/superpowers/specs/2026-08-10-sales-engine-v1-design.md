# Sales Engine V1 Design

**Date:** 2026-08-10  
**Repository:** `justinevans4040-cloud/wake--runtime--recovery`  
**Status:** Approved architecture / pre-implementation  
**Primary rule:** Recovered originals remain immutable. New code is integration/runtime implementation and must never be mislabeled as recovered source.

## 1. Objective

Build a working ForgeFront / WAKE Sales Engine V1 from the recovered business-development IP already identified across:

- Event Revenue Forge OS
- Sales Hunter / Sales Hunter Super lineage
- Marketing Cluster
- Lead Intake And Follow-Up Cluster
- WAKE Operator Runtime
- WAKE Industrial Core v3.2.0
- recovered roster, productization, field-test, and execution-chain evidence

The V1 must transform structured prospect inputs into evidence-backed sales work while preserving a mandatory founder approval gate before any external outreach.

The system should prove the recovered sales architecture in operation without waiting for every historical Lenovo/Houston file to be recovered.

## 2. Architectural Decision

Use **WAKE Industrial Core + a separate Sales Engine runtime module**.

WAKE Industrial Core remains intact and acts as the doctrine/configuration/control layer. The Sales Engine gets its own structured sales data model because the OCCO node schema is not sufficient for CRM-style lead, contact, event, touch, qualification, approval, and outcome state.

No recovered artifact is rewritten to fit the new runtime.

### High-level flow

```text
WAKE Industrial Core
  mission / doctrine / constraints / output contracts
            |
            v
Sales Engine V1
  intake -> signal -> ICP score -> buyer map -> qualification
       -> prospect brief -> outreach drafts -> QC -> founder review
            |
            v
Sales Hunter / Sales Hunter Super behavior layer
            |
            v
WAKE Operator runtime / routing
            |
            v
Founder approval gate
            |
       approved only
            v
Future outbound adapters
```

## 3. V1 Scope

V1 will include:

1. structured prospect intake;
2. persistent lead/opportunity storage;
3. signal capture and provenance;
4. ICP scoring and account tiering;
5. buyer-role mapping;
6. qualification logic;
7. prospect brief generation;
8. outreach draft generation;
9. cadence / next-action generation;
10. QC and founder approval queue;
11. run/evidence logging;
12. funnel and operational metrics;
13. WAKE Operator-compatible activation payloads;
14. Industrial Core-compatible OCCO mission/config records;
15. tests for scoring, qualification, state transitions, approval gating, and persistence.

V1 will **not** automatically send email, LinkedIn messages, SMS, calls, ads, or CRM mutations.

## 4. Hard Safety / Control Boundary

### Founder approval rule

No external communication leaves the system without explicit founder approval.

Every outbound candidate must have an approval state:

- `draft`
- `qc_passed`
- `approved`
- `rejected`
- `sent` (reserved for future adapter use)

V1 must have no code path that marks an item `sent` or invokes an external-send adapter automatically.

### Recovered-source rule

Recovered files, snapshots, doctrine, and historical implementation references are read-only evidence.

All new files must live under an integration/runtime namespace and clearly identify themselves as new implementation.

## 5. Repository Layout

```text
integration/
└── sales_engine_v1/
    ├── README.md
    ├── pyproject.toml
    ├── engine/
    │   ├── __init__.py
    │   ├── orchestrator.py
    │   ├── models.py
    │   ├── state_machine.py
    │   └── evidence.py
    ├── storage/
    │   ├── sqlite_store.py
    │   ├── migrations.py
    │   └── schema.sql
    ├── intake/
    │   ├── json_input.py
    │   ├── csv_input.py
    │   └── manual_input.py
    ├── scoring/
    │   └── icp.py
    ├── qualification/
    │   └── qualify.py
    ├── buyer_mapping/
    │   └── mapper.py
    ├── hunter/
    │   ├── contracts.py
    │   ├── prospect_brief.py
    │   └── outreach.py
    ├── review_queue/
    │   ├── qc.py
    │   └── approval.py
    ├── metrics/
    │   └── funnel.py
    ├── adapters/
    │   ├── industrial_core.py
    │   └── wake_operator.py
    ├── samples/
    │   ├── prospects.example.json
    │   └── mission.example.json
    └── tests/
        ├── test_scoring.py
        ├── test_qualification.py
        ├── test_state_machine.py
        ├── test_approval_gate.py
        ├── test_storage.py
        └── test_end_to_end.py
```

This layout keeps each unit small, independently testable, and replaceable.

## 6. Data Model

SQLite is the V1 persistence layer because it is local, auditable, portable, and does not introduce an external service dependency.

### Core entities

#### `accounts`

- account_id
- company_name
- domain
- industry
- source
- created_at
- updated_at

#### `signals`

- signal_id
- account_id
- signal_type
- description
- source_url_or_reference
- event_name
- event_date
- observed_at
- confidence
- provenance_note

A lead without a source/provenance record may be stored, but it cannot receive an evidence-backed `qualified` status.

#### `contacts`

- contact_id
- account_id
- name
- title
- buyer_role
- email
- phone
- linkedin
- priority
- source
- confidence

#### `opportunities`

- opportunity_id
- account_id
- current_stage
- tier
- icp_score
- qualification_status
- program_type
- budget_posture
- timeline
- pain_point
- current_vendor
- owner
- next_action
- next_action_at
- recycle_reason
- recycle_at

#### `touches`

- touch_id
- opportunity_id
- contact_id
- channel
- message_angle
- status
- occurred_at
- next_touch_at
- objection
- notes

#### `drafts`

- draft_id
- opportunity_id
- contact_id
- channel
- subject
- body
- evidence_refs
- qc_status
- approval_status
- approved_at
- rejection_reason

#### `runs`

- run_id
- mission_id
- started_at
- completed_at
- input_hash
- config_hash
- engine_version
- status
- evidence_path
- error_summary

#### `events`

Append-only event trail for state changes, scoring decisions, qualification decisions, approvals, rejections, and generated outputs.

## 7. ICP Scoring

Implement the recovered 35-point model with seven dimensions, each scored 1-5:

1. event activity / active trigger;
2. company fit;
3. revenue potential;
4. timeline urgency;
5. buyer access;
6. repeat potential;
7. strategic value.

Tier rules:

- 30-35 -> Tier 1
- 23-29 -> Tier 2
- 16-22 -> Tier 3
- below 16 -> Disqualify / suppress / revisit

Every dimension must return both:

- numeric score;
- evidence/reason string.

No opaque aggregate score is allowed.

## 8. Qualification Engine

Qualification evaluates:

- Fit
- Need
- Timeline
- Program
- Budget
- Stakeholder access

A prospect can become `qualified` only when:

- Fit is clear;
- Need is clear;
- Timeline is clear;
- and at least one of Program, Budget, or Stakeholder Access is sufficiently strong to justify discovery.

The engine must return:

- qualification result;
- missing information;
- risk flags;
- recommended next question/action;
- supporting evidence references.

## 9. Buyer Mapping

The buyer mapper classifies contacts into the recovered buying-group roles:

- event owner;
- marketing leader;
- creative leader;
- sales leader;
- executive sponsor;
- procurement / finance;
- operations stakeholder.

The default target is a minimum map of:

- one event/marketing contact;
- one senior decision-maker;
- one alternate/influencer.

The mapper may mark a map incomplete rather than invent contacts.

## 10. Sales Hunter Contract

V1 does not pretend the historical Sales Hunter executable was recovered.

Instead, it implements a new `SalesHunterContract` from the recovered doctrine and lineage.

Inputs:

- mission configuration;
- account record;
- signals;
- contacts / buyer map;
- ICP score breakdown;
- qualification state;
- prior touches and objections;
- approved offer / positioning constraints.

Outputs:

- prospect brief;
- recommended sales angle;
- qualification gaps;
- channel recommendation;
- draft message(s);
- next action;
- evidence references.

`Sales Hunter Super` remains an overlay concept for later activation after the base contract is tested and canonical historical overlay files are either recovered or conclusively unavailable.

## 11. Industrial Core Integration

Industrial Core remains the configuration/doctrine layer.

A Sales Engine mission exported from or represented in Industrial Core should use OCCO fields as follows:

- **Objective:** revenue mission and measurable target;
- **Context:** offer, market, ICP, campaign context, known evidence;
- **Constraints:** approval policy, unsupported-claim rules, contact limits, channels, exclusions;
- **Output:** required prospect briefs, qualification packets, drafts, metrics, and review queue.

The Sales Engine adapter converts this mission into the engine's normalized mission schema.

No direct modification of the Industrial Core application's internal persistence is required for V1.

## 12. WAKE Operator Integration

The engine produces a structured activation payload compatible with WAKE Operator concepts:

- mission_id
- requested_agent
- authority_level
- intent
- current_state
- requested_action
- success_condition
- risk_level
- rollback_path
- evidence_refs

Initial requested agent may be `sales_hunter` as a logical specialist identity even when execution is performed through the new V1 contract implementation.

Every run records whether execution used:

- recovered original runtime;
- recovered pack definition;
- new V1 integration implementation.

This provenance must be visible in logs.

## 13. State Machine

Core opportunity states:

```text
target_identified
  -> signal_validated
  -> buyer_map_built
  -> outreach_ready
  -> engaged
  -> qualified
  -> discovery_booked
  -> discovery_held
  -> senior_sales_accepted

Any applicable state
  -> recycle_nurture
  -> disqualified
```

Transitions require explicit criteria. The orchestrator cannot silently jump stages.

The approval queue is separate from the opportunity stage so draft approval does not falsely imply prospect engagement.

## 14. Evidence and Provenance

Every significant generated decision must preserve:

- run ID;
- input record IDs;
- evidence references;
- source/provenance where available;
- engine version;
- timestamp;
- decision/reason;
- approval actor/state where applicable.

The goal is to distinguish actual evidence from model-generated inference.

## 15. Error Handling

The engine must fail closed where data quality affects external communication.

Examples:

- malformed input -> reject with validation errors;
- missing signal evidence -> allow research state, block evidence-backed qualification;
- missing buyer contact -> mark buyer map incomplete;
- scoring contradiction -> flag for review;
- unsupported claim in generated outreach -> QC failure;
- failed persistence write -> abort run before approval state changes;
- approval ambiguity -> remain unapproved;
- adapter unavailable -> save pending work; never discard the run.

No failure may automatically trigger outbound activity.

## 16. Metrics

V1 metrics should cover:

### Activity
- accounts ingested;
- signals captured;
- contacts mapped;
- drafts generated;
- review items completed.

### Quality
- evidence-complete accounts;
- Tier 1 / Tier 2 / Tier 3 distribution;
- qualification rate;
- buyer-map completeness;
- QC pass rate;
- founder approval/rejection rate.

### Funnel
- account-to-signal;
- signal-to-buyer-map;
- buyer-map-to-outreach-ready;
- engaged-to-qualified;
- qualified-to-discovery;
- discovery-to-accepted.

Outbound response/conversion metrics remain available in the schema but cannot be meaningfully populated until real approved outreach occurs.

## 17. First Controlled Field Test

The first test uses existing ForgeFront assets and the already recovered field-test concept.

Target:

- 20 prospects;
- evidence-backed scoring;
- buyer map where source data permits;
- 3-message draft sequence per qualified prospect;
- disqualification / recycle rules;
- founder review packet;
- no automatic send.

Success criteria:

1. all 20 prospects import without state corruption;
2. every score includes reasons/evidence;
3. no fabricated contacts or signals;
4. qualification criteria are reproducible;
5. every draft is linked to evidence and opportunity state;
6. QC blocks unsupported claims;
7. nothing can leave the system without explicit approval;
8. database export/reopen preserves state;
9. run log reconstructs what happened;
10. founder can identify the best five first-touch candidates from the review packet.

## 18. Testing Strategy

### Unit tests

- score boundaries and tier assignment;
- qualification rule combinations;
- buyer-map completeness;
- state-transition permissions;
- approval-state transitions;
- evidence-link requirements;
- persistence CRUD and migration behavior.

### Integration tests

- JSON intake -> score -> qualify -> draft -> QC -> review;
- CSV intake equivalent;
- restart/reopen database;
- failed-write rollback;
- Industrial Core mission normalization;
- WAKE Operator activation payload generation.

### Negative tests

- attempt to send without approval;
- attempt to invent missing evidence;
- unsupported claim in draft;
- invalid stage jump;
- duplicate account/contact ingestion;
- malformed mission configuration.

## 19. Deferred Work

Not V1 blockers:

- automated web/event scraping;
- paid lead-data providers;
- Gmail sending;
- CRM synchronization;
- LinkedIn automation;
- SMS/calling;
- ad platform integration;
- autonomous `AUTO` mode;
- Sales Hunter Super overlay activation;
- production multi-user auth;
- cloud database;
- mobile UI.

These are adapters/extensions after the core engine proves itself.

## 20. Build Order

1. models + SQLite schema;
2. persistence + migrations;
3. state machine;
4. ICP scorer;
5. qualification engine;
6. buyer mapper;
7. evidence/run logging;
8. Sales Hunter contract + prospect brief;
9. outreach drafts;
10. QC + founder approval queue;
11. metrics;
12. Industrial Core mission adapter;
13. WAKE Operator payload adapter;
14. end-to-end fixture with 20-prospect field-test shape;
15. verification and README.

## 21. Definition of Done

Sales Engine V1 is complete when a fresh local checkout can:

1. initialize its database;
2. ingest a prospect dataset;
3. preserve signal/contact provenance;
4. calculate transparent ICP scores;
5. build buyer-map status;
6. qualify or defer prospects using explicit rules;
7. generate evidence-backed prospect briefs;
8. generate reviewable outreach drafts;
9. QC the drafts;
10. require explicit founder approval;
11. produce metrics and a review packet;
12. survive restart/export/reopen without lost state;
13. emit WAKE Operator-compatible activation records;
14. preserve a complete run/evidence trail;
15. demonstrate that no outbound action can occur automatically.

## 22. Core Principle

The Sales Engine is not a bulk messaging tool.

It is a **trigger-based, evidence-backed revenue operating system** that turns market signals into qualified, reviewable business-development actions while protecting executive attention, preserving provenance, and keeping external communication under human control.
