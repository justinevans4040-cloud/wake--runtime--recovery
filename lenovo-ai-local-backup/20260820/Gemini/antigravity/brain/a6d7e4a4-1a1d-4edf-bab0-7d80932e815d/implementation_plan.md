# Hostile Audit & Comprehensive Hardening Plan: WAKE Engine V6

## Executive Summary
This implementation plan defines a complete, adversarial audit and hardening pass across WAKE Engine V6. Every stub, simulated delivery claim, signature mismatch, duplicate endpoint, and non-functional button will be eliminated and replaced with robust, truthful, high-performance execution.

---

## User Review Required

> [!IMPORTANT]
> **No Theater Rule & Truthful Computing Standard**:
> 1. **Video Rendering**: If FFmpeg is not installed, the engine will no longer write JSON manifests disguised as `.mp4` files. It will output transparent `.manifest.json` bundles and report accurate rendering requirements.
> 2. **Voiceover Synthesis**: The voice engine will generate authentic audio files on disk (via desktop SAPI/WebAudio) or explicitly return browser synthesis cues without claiming phantom `.mp3` files.
> 3. **Social Publisher**: Account connections and post dispatches will no longer fake live TikTok/YouTube URLs without credentials; they will be accurately labeled as local staging queues and outbox dispatches.
> 4. **Autonomous Engineer & Coder**: The Engineer agent's schema will be upgraded to full Tier-Zero compliance with formal contracts and test definitions, passing all No-Theater audits.

---

## Proposed Changes

### Component 1: Server Core & Route Cleanliness ([`server/index.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/index.js))

#### [MODIFY] [`server/index.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/index.js)
- **Fix `askOllama` caller in `POST /api/engineer/code`**: Ensure exact argument matching (`{ status, agent, message, context, profile, requestedModel }`).
- **Remove Duplicate Routes**: Remove duplicate declarations of `POST /api/projects/:id/export-vault` and `POST /api/projects/import-vault`.
- **Integrate `ENGINEER_AGENT` into Tier Zero Spec**: Equip `ENGINEER_AGENT` with explicit contract schemas, tools, A2A routes, and test definitions so `/api/no-theater/status` returns 0 violations.

---

### Component 2: Tier Zero Runtime & Tool Implementations ([`server/tier-zero-runtime.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/tier-zero-runtime.js))

#### [MODIFY] [`server/tier-zero-runtime.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/tier-zero-runtime.js)
- Add native tool implementations in `TIER_ZERO_TOOLS` for Engineer agent:
  - `generate_code(spec)`
  - `review_diff(diff)`
  - `scaffold_feature(requirement)`
- Add `engineer` agent definition to `TIER_ZERO_AGENT_PIPELINE` using `buildAgent(...)`.

---

### Component 3: Chat Profiles & Timeouts ([`server/chat-profiles.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/chat-profiles.js))

#### [MODIFY] [`server/chat-profiles.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/chat-profiles.js)
- Increase `engineer` profile timeout to `45000ms` (up to `60000ms` in elite mode) to accommodate cold warmup of 7B remote models over network without aborting.

---

### Component 4: Media, Video & Voice Engines ([`server/video-engine.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/video-engine.js), [`server/voiceover-engine.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/voiceover-engine.js))

#### [MODIFY] [`server/video-engine.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/video-engine.js)
- Fix false `.mp4` file writing when FFmpeg is not available: write `.video-manifest.json` with explicit status flag.

#### [MODIFY] [`server/voiceover-engine.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/voiceover-engine.js)
- Ensure generated audio is either authentically written or labeled with truthful metadata.

---

### Component 5: Social Publisher & Queue Engine ([`server/social-publisher.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/social-publisher.js))

#### [MODIFY] [`server/social-publisher.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/social-publisher.js)
- Eliminate simulated external URLs and fake "live delivery" claims. Accurately brand as "Local Staging Queue" and "Local Outbox Dispatched".

---

### Component 6: Client UI Hardening & Button Audit ([`src/main.jsx`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/src/main.jsx))

#### [MODIFY] [`src/main.jsx`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/src/main.jsx)
- Audit all workspace buttons, modals, copy actions, and dropdowns.
- Ensure error states cleanly render actionable recovery messages instead of generic failure toasts.
- Verify active AI model selector correctly syncs with `/api/models` and persists in local storage.

---

## Verification Plan

### Automated Tests & Audits
1. **No-Theater Audit**:
   - `GET /api/no-theater/status` -> Must return `ok: true, violations: 0`.
2. **Tier Zero Spec Audit**:
   - `GET /api/tier-zero/audit` -> Must return `ok: true, violations: 0`.
3. **Autonomous Engineer & Coder Execution**:
   - `POST /api/engineer/code` -> Must execute live code generation via Ollama without falling back to offline scaffold.
4. **Vite Production Build**:
   - `npm run build` -> Must succeed with zero compiler or bundle errors.

### Manual Verification
- Test all 7 primary & secondary workspaces in the browser UI.
- Verify model switching between `Auto`, `Qwen 2.5 Coder (7b)`, `Qwen 2.5 Coder (3b)`, `Llama 3.2`, and `Llama 3.1`.
- Verify Snapshot creation, Source Import, and Export generation.
