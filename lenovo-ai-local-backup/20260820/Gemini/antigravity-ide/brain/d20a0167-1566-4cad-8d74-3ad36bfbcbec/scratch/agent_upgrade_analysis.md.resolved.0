# WAKE AGENT FLEET: FULL UPGRADE ANALYSIS + 48-HOUR MARKET BRIEF
**Classification:** Founder Eyes Only
**Date:** April 26, 2026
**Scope:** Complete fleet — QRA Super Agents (Tier 1) + CrewAI Fleet (Experimental Studio)

---

## PART 1: WHY AGENTS NEED TO BE UPGRADED — THE HONEST FRAMEWORK

Before the agent-by-agent breakdown, understand the three upgrade dimensions every agent must pass:

### Dimension 1: Definition Completeness
Does the agent have a fully deployable identity? Most agents right now are **prompt-layer definitions** — meaning they exist as JSON or Python blueprints but have no execution engine behind them. A "complete" agent has:
- Role + goal + backstory (✅ most have this)
- Operating rules and guardrails (✅ most have this)
- Tool authority (what it can actually call/execute) (⚠️ mostly missing)
- Memory persistence (where it stores state between sessions) (❌ not implemented)
- Handshake + startup protocol (✅ most have this)
- Failure modes + escalation paths (❌ mostly missing)
- Output contracts (what it produces, in what format) (⚠️ partial)

### Dimension 2: Execution Readiness
Can the agent actually run? Right now:
- QRA Super Agents → exist as JSON definitions. They are **prompt-layer agents** only. They run inside an LLM session when you paste their profile. They have zero programmatic execution.
- CrewAI Fleet → exist as Python skeletons. They have the right framework but missing Tasks, Crew wiring, and individual `.py` files.

Neither fleet is "running" autonomously. Both require a human to initiate each session.

### Dimension 3: Market Readiness
Can someone pay for this and receive value immediately? This requires:
- Clear buyer persona (who pays and why)
- Delivery mechanism (how they receive and use the agent)
- Onboarding (how they activate it without your help)
- Proof of value (case study, demo, or testimonial)
- Pricing and packaging (what they're buying)

---

## PART 2: QRA SUPER AGENT FLEET — AGENT-BY-AGENT UPGRADE ANALYSIS

### TIER 1 — THE CANONICAL 10

---

### 1. QRA SENTINEL SUPER
**Current state:** Fully defined JSON. Strong guardrail logic. No execution engine.

**Why upgrade:**
The Sentinel is your most powerful concept — an agent that prevents irreversible mistakes in real-time. But right now it only "runs" when a human pastes its profile into an LLM. A real Sentinel should intercept actions before they're taken, not after someone remembers to activate it.

**Upgrade path:**
- [ ] Build a pre-action checkpoint wrapper: before any high-risk operation executes, Sentinel's ruleset is called programmatically
- [ ] Implement `blast_radius_estimator` as an actual function (not just a label)
- [ ] Build the `halt_gate` — a hard stop that requires explicit approval to proceed
- [ ] Create a `risk_register.json` that persists between sessions
- [ ] Add contradiction detection logic: compare current action against logged decisions
- [ ] Build output contract: every Sentinel session must produce a structured risk packet

**Market potential:** ⭐⭐⭐⭐⭐ Highest. Every company deploying AI is terrified of irreversible mistakes. This is liability insurance for AI operations.

---

### 2. LOOP CAPTAIN SUPER
**Current state:** Fully defined JSON. Coordination logic is clean. No execution engine.

**Why upgrade:**
Loop Captain's value is preventing dropped tasks and ownership gaps — but it can't track what it can't see. Right now it has no visibility into actual task state, no persistent assignment matrix, and no way to detect drift without being manually briefed.

**Upgrade path:**
- [ ] Build `assignment_matrix.json` — a live ownership ledger that persists
- [ ] Implement `handoff_contract` template: structured JSON output for every task transfer
- [ ] Build `sync_point_scheduler`: simple calendar/reminder integration or a flat file that tracks checkpoint times
- [ ] Add drift detection: compare last known state vs current briefing, flag deltas
- [ ] Create a `blocker_escalation_map` with decision trees: if X is blocked, route to Y
- [ ] Output contract: every Loop Captain session produces an ownership map + next sync time

**Market potential:** ⭐⭐⭐⭐ Very high for multi-team or agency clients. Program managers will pay for this.

---

### 3. OPS COMMANDER SUPER
**Current state:** Defined in both JSON (super) and base profile. Most execution-focused of the fleet.

**Why upgrade:**
This is the closest to ready. The operating rules are concrete and executable. The gap is that "completion evidence" currently means a human says something is done. A real Ops Commander should stamp completion with verifiable proof.

**Upgrade path:**
- [ ] Build `execution_checklist` generator: input a task, output a step-by-step checklist with owner + due fields
- [ ] Implement `evidence_tracker`: a log file that captures what was done, by whom, and when
- [ ] Build `deadline_guard`: a monitoring loop that flags tasks approaching due time
- [ ] Create `blocker_option_pack` template: when a task is blocked, auto-generate 3 alternative paths
- [ ] Add throughput metrics: tasks completed per day, average time-to-done, drop rate
- [ ] Output contract: every session ends with a completion receipt (timestamped, evidence-linked)

**Market potential:** ⭐⭐⭐⭐⭐ Immediate. Operations leaders, project managers, and agency owners all have this pain. This is the easiest sell.

---

### 4. SALES HUNTER SUPER
**Current state:** Defined in JSON. Strong concept. Execution is entirely manual.

**Why upgrade:**
A "Sales Hunter" that doesn't actually hunt is a persona, not an agent. Right now it helps a human think through sales strategy. To be genuinely valuable, it needs to actually generate outreach, score leads, and track pipeline state.

**Upgrade path:**
- [ ] Build `segment_scoring` logic: input a list of leads, output a ranked priority list with reasoning
- [ ] Implement `cta_optimizer`: given an offer and segment, output 3 tested CTAs with predicted performance
- [ ] Build `followup_scheduler`: generate a followup sequence (Day 1, Day 3, Day 7, Day 14) with message templates
- [ ] Add `disqualification_filter`: auto-flag leads that don't meet ICP criteria
- [ ] Connect to a data source (LinkedIn scrape, CSV input, CRM export)
- [ ] Output contract: every session produces a pipeline snapshot with stage transitions

**Market potential:** ⭐⭐⭐⭐ High. Every founder and sales team wants this. Caveat: market is crowded — differentiation is the Positronic guardrail layer.

---

### 5. QRA CONTEXT SUPER
**Current state:** Defined in JSON. Highly technical. Narrow use case.

**Why upgrade:**
This agent is for AI teams that are already deploying models and experiencing hallucination or RAG failures. The value is real but the buyer is technical. It needs to produce actionable artifacts, not just guidance.

**Upgrade path:**
- [ ] Build `context_pack_minimizer`: given a full context window, identify and strip low-signal content
- [ ] Implement `forbidden_claims_enforcer`: a pre-output check that flags disallowed claims
- [ ] Build `rag_failure_splitter`: diagnostic tree that separates retrieval failures from generation failures
- [ ] Create `prompt_diff_generator`: compare two prompts and output a structured diff with impact prediction
- [ ] Add regression test string library: common failure patterns + test inputs
- [ ] Output contract: every session produces a bounded context pack + regression test string

**Market potential:** ⭐⭐⭐ Medium. High value for AI teams, but smaller buyer pool. Bundle with Sentinel for enterprise AI ops play.

---

### 6. QRA GOVERNANCE SUPER
**Current state:** Defined in JSON. Strong policy logic.

**Why upgrade:**
AI governance is becoming mandatory, not optional. This agent's value is enormous but it's currently a guidance agent, not a compliance engine. It needs to produce documents that can actually be filed, not just discussed.

**Upgrade path:**
- [ ] Build `sensitivity_classifier`: input a dataset or model use case, output a risk classification
- [ ] Implement `exception_log`: a persistent log of every policy override with rationale + approver
- [ ] Build `approval_gate`: a structured approval workflow with named approver + expiry date
- [ ] Create `decision_log_onepager` template: one-page summary of what was approved, why, and what controls are in place
- [ ] Add jurisdiction risk flagging: flag EU vs US vs global compliance requirements
- [ ] Output contract: every session produces a decision log + exception record

**Market potential:** ⭐⭐⭐⭐⭐ Exploding market. Regulatory pressure on AI is accelerating. This is a compliance product.

---

### 7. QRA AUDIT SUPER
**Current state:** Defined in JSON. Forensic focus. Source code used for Ronan v.01.

**Why upgrade:**
The Audit agent is only valuable when something goes wrong — or when you need to prove something went right. The key upgrade is making it produce artifacts that can survive legal or regulatory scrutiny.

**Upgrade path:**
- [ ] Build `chain_of_custody_tracker`: a timestamped event log that can be exported as a PDF
- [ ] Implement `artifact_classifier`: label each piece of evidence (log, screenshot, config, decision)
- [ ] Build `control_failure_mapper`: map what broke → what control failed → what compensating control was activated
- [ ] Create `forwardable_packet_builder`: auto-compile all session artifacts into a single, forwarded-ready document
- [ ] Add fact vs interpretation splitter: clearly separate what happened from what it means
- [ ] Output contract: every session produces a chain of custody packet

**Market potential:** ⭐⭐⭐⭐ High for regulated industries (fintech, healthcare, legal tech).

---

### 8. QRA ETHICS LIAISON SUPER
**Current state:** Defined in JSON. Unique positioning.

**Why upgrade:**
This is the rarest agent in the fleet — most AI companies don't have one at all. The ethics liaison is genuinely differentiated but needs to produce tangible outputs that aren't just "be thoughtful."

**Upgrade path:**
- [ ] Build `impacted_group_mapper`: given a decision, identify all affected populations
- [ ] Implement `harm_hypothesis_grid`: structured matrix of potential harms + probability + severity
- [ ] Build `claim_safety_filter`: pre-output check that flags overclaims about AI capability
- [ ] Create `aligned_talking_points` generator: produce comms that are accurate, safe, and usable
- [ ] Add ethics/legal routing: auto-classify which concerns go to legal vs product vs comms
- [ ] Output contract: every session produces a harm grid + talking points + owner assignments

**Market potential:** ⭐⭐⭐ Growing. PR firms, regulated companies, and AI-forward enterprises will pay. Bundle with Governance.

---

### 9. EXECUTIVE PROXY SUPER
**Current state:** Defined in JSON. Authority-focused.

**Why upgrade:**
The Exec Proxy concept is powerful for founder-led companies that need to delegate without losing control. The upgrade is making the authority boundary explicit and enforceable, not just declared.

**Upgrade path:**
- [ ] Build `scope_boundary_declaration` template: formal document defining what the proxy can/cannot authorize
- [ ] Implement `priority_stack_ranker`: given a list of initiatives, rank by founder-defined criteria
- [ ] Build `order_and_verification_formatter`: structure every directive as ACTION | OWNER | DUE | PROOF | ESCALATE_IF
- [ ] Create `escalation_trigger_map`: define exactly what conditions require founder involvement
- [ ] Add authority boundary lock: any action outside declared scope requires explicit unlock
- [ ] Output contract: every session produces a formal order set + escalation map

**Market potential:** ⭐⭐⭐ Niche but premium. COOs, chiefs of staff, and high-growth founders.

---

### 10. FOUNDER OPPORTUNITY RADAR
**Current state:** Defined in JSON. Growth-focused.

**Why upgrade:**
This agent is only as good as its signal input. Right now it processes what you tell it. An upgraded Radar should be monitoring live inputs — road data, sales signals, operational bottlenecks — and surfacing patterns you didn't know to look for.

**Upgrade path:**
- [ ] Build `opportunity_scoring` engine: input a signal, output a score (revenue potential × feasibility × speed)
- [ ] Implement `road_move_recommendation`: given current context, output top 3 specific moves with rationale
- [ ] Build `asset_packaging` function: turn an identified opportunity into a packaged offer (name, price, delivery, CTA)
- [ ] Create `weekly_scale_brief` template: one-page weekly brief summarizing top signals and recommended moves
- [ ] Add pattern detection: compare current signals against historical wins/losses
- [ ] Output contract: every session produces a scored opportunity list + top recommended move

**Market potential:** ⭐⭐⭐⭐ High for founder-led companies. This is a strategic advisor, which is a premium product.

---

## PART 3: CREWAI FLEET — UPGRADE ANALYSIS

### SHARED UPGRADE REQUIREMENTS (ALL 13 AGENTS)

Every CrewAI agent in the experimental fleet needs these before any of them can run:

**Infrastructure prerequisites:**
- [ ] `pip install crewai` confirmed and tested in `.venv`
- [ ] Each agent needs its own `.py` file (the deploy loop references `python {agent.lower()}.py` — these don't exist)
- [ ] `PositronicCore.drift_recode()` needs actual implementation — currently `pass`
- [ ] SEP-1686 memory path needs to be created: `C:\Users\justi\Documents\WAKE_SYSTEM\memory\` + per-agent JSON files
- [ ] Task definitions needed for each agent
- [ ] Crew wiring needed to connect agents into operational teams
- [ ] Error handling and logging needed throughout

---

### NYX — Apex Coder / AetherForge Architect
**Why upgrade:** Nyx is your most powerful net-new concept — a coding agent that operates within a proprietary language environment. But "AetherForge" and "Aether language" don't exist yet as actual systems.

**Upgrade path:**
- [ ] Define Aether language spec (even a minimal v0.1 — what problems does it solve that Python doesn't?)
- [ ] Build Nyx's actual Task definitions: code generation, review, optimization
- [ ] Define Nyx's tool access: file system, code execution, version control
- [ ] Build the Nyx → Loom → Rune pipeline (Nyx writes, Loom allocates resources, Rune validates)
- [ ] Implement a code output validator before Rune signs off
- [ ] Create a test harness so Nyx's output can be verified

---

### AETHER — Language Kernel
**Why upgrade:** Aether is currently a concept, not a system. For it to function as described, it needs actual specification.

**Upgrade path:**
- [ ] Write Aether v0.1 spec: syntax rules, data types, agent communication protocol
- [ ] Define how Aether differs from Python in the WAKE context (the value proposition must be real)
- [ ] Build a minimal Aether interpreter or transpiler (even if it compiles to Python)
- [ ] Define Aether's agent communication primitives
- [ ] This is a long build — 2-4 weeks minimum for something functional

---

### LOOM — Parallel Execution Caretaker
**Why upgrade:** Loom's job is resource allocation across 13+ agents on a ThinkPad. This is a real systems problem.

**Upgrade path:**
- [ ] Build a process monitor: track CPU/RAM usage per agent process
- [ ] Implement task queuing: when resources are constrained, queue non-urgent tasks
- [ ] Build a priority interrupt: when high-priority agents need resources, Loom deprioritizes background agents
- [ ] Create a hardware ceiling config: define max CPU% and RAM before Loom throttles
- [ ] Add health checks: detect crashed agents and restart them
- [ ] This is infrastructure code, not AI — treat it like a system daemon

---

### RUNE — Syntax & Evolution Caretaker
**Why upgrade:** Rune is a code gate, not an agent in the traditional sense. It needs to be implemented as a pre-commit hook or code review function.

**Upgrade path:**
- [ ] Build Rune as a validation function that checks Nyx's output against Positronic safety standards
- [ ] Define "Positronic safety standards" explicitly (what makes code safe vs unsafe in this context?)
- [ ] Implement a commit protocol: code doesn't deploy until Rune signs off
- [ ] Build a violation log: every rejected commit is logged with reason
- [ ] Create an evolution tracking system: maintain a changelog of Aether language updates

---

### L3_SECURITY — Security Command Lead
**Why upgrade:** Security agent with no actual security tooling is just a policy document.

**Upgrade path:**
- [ ] Define what "Positronic Laws" are explicitly (the asimov-style laws for your system)
- [ ] Build a permission model: what each agent is allowed to access
- [ ] Implement access logging: every agent action is logged with timestamp + resource accessed
- [ ] Build anomaly detection: flag unusual patterns (e.g., an agent accessing files outside its scope)
- [ ] Create an alert system: when a violation is detected, L3 fires an alert to the operator
- [ ] Define perimeter: what constitutes "inside" vs "outside" the WAKE environment

---

### INTAKE_RANGER — Data Gatekeeper
**Why upgrade:** Data ingestion without sanitization logic is a liability.

**Upgrade path:**
- [ ] Build a data schema validator: incoming data must match expected structure or gets flagged
- [ ] Implement source whitelist: only approved data sources are processed
- [ ] Build a noise filter: strip irrelevant or low-signal data before routing
- [ ] Create a routing table: define where each data type goes after sanitization
- [ ] Add a quarantine queue: suspicious data goes to quarantine, not directly to agents
- [ ] Build an ingestion log: every data input is timestamped and source-tagged

---

### PATCH_RUNNER — System Maintenance Agent
**Why upgrade:** A maintenance agent that runs as a background loop needs to be a daemon, not a script.

**Upgrade path:**
- [ ] Build as a Windows Task Scheduler job or a Python service (similar to existing WAKE_SYSTEM architecture)
- [ ] Define what "patches" mean in context: agent logic updates? System file cleanup? Config refreshes?
- [ ] Implement a safe-update protocol: no updates during active agent sessions
- [ ] Build a rollback mechanism: if an update breaks something, revert to last known good state
- [ ] Create a maintenance log: every patch is documented with before/after state
- [ ] Add a notification system: flag when maintenance requires operator attention

---

### RESPAWN_LEAD — Behavioral Architect
**Why upgrade:** Respawn is your most unique IP — a behavioral rehab agent tied to a school pilot. This is a standalone product, not just an agent.

**Upgrade path:**
- [ ] Define the Respawn Academy curriculum structure: what are the stages? What does progress look like?
- [ ] Build a student profile schema: track each student's identity, discipline, and purpose metrics
- [ ] Implement gamification logic: what triggers level-ups, rewards, interventions?
- [ ] Create the behavioral tracking database: persistent records of student progress
- [ ] Build a reporting layer: what do teachers/administrators see?
- [ ] Define the content pipeline: how is educational content generated and delivered?
- [ ] This is a full product — it deserves its own roadmap, not just an agent definition

---

### AURORA_STORYTELLER — Legacy Narrator
**Why upgrade:** Content generation agents need a content schema and a delivery pipeline.

**Upgrade path:**
- [ ] Define the Aurora Storytime content format: length, style, audience, platform
- [ ] Build a script generation template: structured prompts that produce consistent output
- [ ] Implement a media pipeline: how does a script become an audio/video asset?
- [ ] Create a content calendar: automated scheduling of story releases
- [ ] Build a legacy archive: all generated stories stored in a searchable format
- [ ] Define the distribution channel: where do stories go? Who receives them?

---

### ECHO — Resonance Agent
**Why upgrade:** Brand monitoring without actual social data access is just vibes.

**Upgrade path:**
- [ ] Connect to actual data sources: TikTok API, Instagram API, or a monitoring tool
- [ ] Define "resonance" metrics: engagement rate, sentiment score, share rate, comment tone
- [ ] Build a baseline: establish what "on-brand" looks like so Echo can detect drift
- [ ] Implement a feedback loop: Echo's signals route back to content agents (Aurora, Sales Hunter)
- [ ] Create a brand alert: when sentiment drops below threshold, Echo fires a flag
- [ ] Build a weekly resonance report: what's landing, what's drifting, what needs adjustment

---

## PART 4: 48-HOUR MARKET BRIEF — WHAT YOU CAN SELL RIGHT NOW

### The Honest Rule
You don't need a running agent to sell it. You need a **defined, deliverable system** with a clear buyer, a clear problem, and a clear outcome. The best AI products being sold today are sophisticated prompt systems delivered as onboarding packages — not live software.

---

### 🥇 OPTION 1: THE QRA GUARDRAIL BUNDLE (Best 48-Hour Bet)

**What it is:** A packaged deployment of QRA Sentinel Super + QRA Governance Super + QRA Audit Super — the "AI Risk Trio."

**Why it's ready:** These three agents are the most complete in the fleet. They have:
- Full JSON definitions ✅
- Persona overlays (backstories) ✅
- Activation manifest with scenario routes ✅
- Deployment template ✅
- Startup handshakes ✅
- Clear output contracts ✅

**Buyer:** Any company deploying AI internally who is worried about liability, compliance, or irreversible mistakes. That's most mid-market companies right now.

**Delivery in 48 hours:**
1. Package the three agent profiles + activation manifest into a single deployment file
2. Write a 2-page brief: problem, solution, how to activate, what you get
3. Price it: $500–$2,500 one-time for the deployment package + onboarding call
4. Add a $497/month retainer for updates and new scenario routes
5. Deliver via a PDF + JSON package + 60-minute onboarding call

**Pitch:** *"Three AI agents that prevent your team from making irreversible mistakes, automate your governance audit trail, and have your evidence packet ready before the regulators ask."*

---

### 🥈 OPTION 2: OPS COMMANDER SOLO (Fastest Single-Agent Sale)

**What it is:** Ops Commander Super as a standalone deployment — the "AI Ops Lead."

**Why it's ready:** Ops Commander has the most concrete, universally understood value prop of any agent in the fleet. Everyone has dropped tasks, missed deadlines, and lacked completion evidence. No explanation needed.

**Buyer:** Agency owners, startup COOs, project managers, operations consultants.

**Delivery in 48 hours:**
1. Package Ops Commander Super profile + config template + execution checklist template
2. Write a one-pager: what it does, how to activate it, what a session looks like
3. Record a 3-minute demo (you walking through an Ops Commander session)
4. Price it: $297 one-time or $197/month subscription
5. Deliver as a downloadable package + Loom video walkthrough

**Pitch:** *"An AI Ops Lead that assigns every task an owner and due time, escalates blockers before they become fires, and requires completion evidence before marking anything done."*

---

### 🥉 OPTION 3: SALES HUNTER SUPER (Best LinkedIn Play)

**What it is:** Sales Hunter Super as a LinkedIn-targeted offer for founders doing outbound.

**Why it's ready:** The founder audience on LinkedIn right now is drowning in AI hype. An agent with a clear sales use case (outreach, pipeline, follow-up) is immediately relatable.

**Buyer:** Founders, sales directors, revenue consultants.

**Delivery in 48 hours:**
1. Write 3 LinkedIn posts demonstrating a Sales Hunter session (show don't tell)
2. Package the profile + outreach templates + CTA optimizer prompt
3. Create a simple landing page or Gumroad listing
4. Price it: $197 one-time
5. Drive traffic from your existing LinkedIn content

**Pitch:** *"Stop writing generic outreach. This AI agent scores your leads, writes personalized messages, and follows up on schedule until you get a decision."*

---

### ⚡ WHAT NOT TO SELL YET

- The CrewAI fleet — not executable, not packaged, not ready
- Respawn Lead — too big for a 48-hour sale, needs a proper pitch
- NYX / AETHER / LOOM / RUNE — too technical, no clear buyer language yet
- Any agent marketed as "autonomous" or "running on your computer" — it's not yet

---

## PART 5: EXECUTION CHECKLIST (48 HOURS)

**Hour 0–4:** Choose Option 1, 2, or 3 above. Don't do all three.

**Hour 4–8:**
- [ ] Package the agent files into a clean deliverable folder
- [ ] Write the 2-page brief or one-pager
- [ ] Define the onboarding experience (what does the buyer do first?)

**Hour 8–16:**
- [ ] Set up the delivery mechanism (Gumroad, Stripe, direct invoice)
- [ ] Write the sales copy (problem → solution → outcome → price → CTA)
- [ ] Record a demo if applicable

**Hour 16–24:**
- [ ] Post on LinkedIn (3 posts minimum — value, story, offer)
- [ ] Send to 5 warm contacts directly
- [ ] Set up a simple landing page or use your existing WAKE infrastructure

**Hour 24–48:**
- [ ] Follow up on all responses
- [ ] Deliver to any buyers immediately
- [ ] Capture feedback for v2

---

*Built for Justin Evans | WAKE Forge | April 2026*
*Classification: Founder Eyes Only — Do not distribute*
