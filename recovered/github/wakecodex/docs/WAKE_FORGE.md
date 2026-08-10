# WAKE Forge Foundation

## Purpose

WAKE Forge is the layer where WAKE agents and clusters are defined, packaged, validated, and prepared for runtime execution.

This repo is not WAKE Core. WAKE Core remains a separate private project that defines high-level behavior, directives, memory, and long-range logic.

This repo is the production runtime side:

- content pipeline
- execution tooling
- publishing queue
- agent pack scaffolding
- sellable agent cluster catalog
- drift/recode governance
- pilot delivery checklists
- later packaging for sale

## Platform Layers

1. `WAKE Core`
   Private brain. Rules, directives, memory, behavior standards.
2. `WAKE Forge`
   Where agents and clusters are authored, structured, and validated.
3. `WAKE Runtime`
   Where approved packs execute through scripts, queues, and future orchestration.
4. `WAKE Console`
   The eventual control surface for packs, jobs, logs, and approvals.
5. `WAKE Market`
   Future packaging and commercial delivery of sellable packs.

## Agent Pack Contract

Every pack lives under `agent_packs/<pack_id>` and includes:

- `manifest.json`
- `README.md`
- `prompts/system.md`
- `prompts/tasks.md`
- `notes/market.md`

## Manifest Expectations

The current schema is `wake-agent-pack/v1`.

Required sections:

- identity: `id`, `display_name`, `kind`, `category`, `brand`
- state: `visibility`, `status`
- core: role, objective, context, constraints, output contract
- runtime: mode, kill switch, human approval, tool/permission policy
- cluster: members and handoffs
- packaging: sellable flag, target customer, deliverables, price model
- artifacts: prompt and documentation file references

## Commands

Create a new pack:

```powershell
wake forge-init marketing_cluster --name "Marketing Cluster" --kind cluster --category marketing --sellable
```

Validate all packs:

```powershell
wake forge-validate
```

Validate a single pack:

```powershell
wake forge-validate --target marketing_cluster
```

List packs:

```powershell
wake forge-list
```

## Design Rules

- REVIEW mode by default
- AUTO only after explicit approval
- Keep kill switches intact
- Keep WAKE Core private
- Productize the outer workers, not the private brain
- Treat clusters as coordinated teams, not just one bigger prompt
- Give every team lead drift sensing, diagnosis, recode, verification, and reentry authority
- Pause D2 or higher drift before the agent continues unsupervised
- Escalate D3-D4 drift to QRA and the Security Deployment Team

## Near-Term Direction

The first useful pack types are likely:

- marketing cluster
- content production cluster
- lead intake and follow-up cluster
- security deployment team
- operations support cluster
- service business dispatch cluster
- incident response cluster
- founder elite standalone operators

## Founder Elite Direction

Founder Elite agents should be treated as standalone deployable assets, not just cluster members buried in a roster.

Near-term founder elite priorities:

- `agent_vale_vanguard_operator`
- `nyx_coding_operator`
- `wake_operator_runtime`
- `rune_validation_officer`
- `loom_resource_commander`
- `echo_resonance_operator`
- `forge_vanguard_cluster`

This gives WAKE a founder-only deployment spine where the best operators can be launched individually as pinch hitters, while still rolling up into a stronger elite cluster when needed.

## Founder Elite A2A

Founder Elite operators must communicate at the highest A2A level.

That means:

- shared protocol contract
- explicit authority levels
- structured payload fields
- verification and recovery lanes
- blocking authority for validation, runtime, and drift conditions

Reference protocol:

- `docs/FOUNDER_ELITE_A2A_PROTOCOL.md`

Minimum Founder Elite A2A participants:

- `agent_vale_vanguard_operator`
- `nyx_coding_operator`
- `wake_operator_runtime`
- `rune_validation_officer`
- `loom_resource_commander`
- `echo_resonance_operator`

Each pack should be able to stay internal first, then graduate into a sellable pack once runtime, logging, approvals, and quality are proven.
