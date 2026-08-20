# Social Media Swarm — Full Roster Orchestration Plan

This plan outlines the architecture for deploying your entire 20+ agent roster (`Agent Roster1`) into the `wakecodex` environment to fully automate your social media operations.

## User Review Required

> [!IMPORTANT]
> This is a massive architectural upgrade. We are moving from single-script automation to a **multi-agent orchestration system**. Please review the structure below and confirm this aligns with your vision.

## Open Questions

> [!WARNING]
> Before I write the code, I need to know:
> 1. **Target Platforms:** Which social platforms are we hitting first? (e.g., X/Twitter, LinkedIn, Instagram, TikTok)
> 2. **LLM Backend:** What model provider are we using to power these agents? (e.g., OpenAI GPT-4, Anthropic Claude, or local models)
> 3. **API Keys:** Do we already have the API credentials for the social platforms ready in your environment?

## Proposed Changes

### Core Agent Infrastructure

This layer will allow WAKE to load, manage, and dispatch your agent profiles.

#### [NEW] `src/wake_automation/core/agent_manager.py`
- Creates an `AgentManager` class that reads all `.profile.json` files from `c:\Users\justi\OneDrive\Desktop\Agent Roster1`.
- Parses the `prime_directive`, `operating_rules`, and `tone` into actionable system prompts.
- Groups agents by their designation (VAL, Cluster Core, QRA, Sales, Ad Blitz).

#### [NEW] `src/wake_automation/core/orchestrator.py`
- Implements the handoff logic based on `qra_emerge_orchestration.profile.json`.
- Manages the state and context window as tasks move from agent to agent.

---

### Social Automation Pipeline

This is where the actual social media work gets done, routed through your specific agent roles.

#### [NEW] `src/wake_automation/pipelines/social_swarm.py`
This new pipeline will orchestrate the full social media lifecycle:
1. **Executive Command (VAL Core):** Sets the daily narrative and objectives.
2. **Strategy & Curation (QRA Emerge):** `data_curator` finds trending topics, `workflow_design` maps out the post schedule.
3. **Production (Cluster Core):** `intake_sort` structures the raw ideas, `comms` drafts the copy, `metrics` ensures it's optimized.
4. **Review (Cluster Core):** `qc_sentinel` reviews the drafts against your brand voice.
5. **Deployment (Cluster Core):** `ship_lead` executes the API calls to post the content.
6. **Monitoring (QRA):** `signal_watch` monitors engagement, `triage` handles replies/backlash.

#### [MODIFY] `src/wake_automation/cli.py`
- Add commands to trigger the social swarm (e.g., `wake swarm start --objective "Launch new product"`).

## Verification Plan

### Automated Tests
- Unit tests for the `AgentManager` to ensure all 22 profiles load perfectly without breaking.
- Mock the LLM and Social API responses to test the multi-agent handoff (e.g., ensuring `qc_sentinel` actually rejects bad drafts before `ship_lead` posts them).

### Manual Verification
- We will run a "dry run" where the system generates a full day's worth of social content and logs it to a file instead of posting it.
- You can manually review the output to ensure the agents are speaking in your voice and following their directives before we flip the switch to go live.
