# ⚡ WAKE Engine V6 — Elite Free Local & Remote AI Architecture

## Overview & Architecture Summary
WAKE Engine V6 is now fully wired for **100% free, private AI inference** with zero subscription or token costs. The system harnesses both local hardware and your dedicated remote rig (`ichabodcrane` with NVIDIA GTX 1050 Ti GPU over encrypted Tailscale).

```mermaid
flowchart TD
    UI[WAKE Engine V6 UI] --> Switcher[Dynamic Model Switcher]
    UI --> Agents[Agent Swarm Console]
    
    Switcher --> Backend[WAKE Express Backend :8786]
    Agents --> Backend
    
    Backend --> |Auto Priority Check| RemoteOllama[Remote Rig: ichabodcrane<br>100.77.131.28:11434<br>NVIDIA GPU Accelerated]
    Backend -.-> |Fallback| LocalOllama[Local Laptop Ollama<br>127.0.0.1:11434]
    
    RemoteOllama --> Qwen7B[qwen2.5-coder:7b<br>Code Specialist]
    RemoteOllama --> Qwen3B[qwen2.5-coder:3b<br>100% GPU VRAM]
    RemoteOllama --> LlamaFast[llama3.2:3b<br>Ultra Fast Copy]
    RemoteOllama --> LlamaDeep[llama3.1:8b<br>Deep Strategy & QA]
```

---

## What Was Built & Verified

### 1. Remote GPU AI Node (`ichabodcrane`)
- **Connection**: Encrypted Tailscale mesh network (`100.77.131.28:11434`).
- **GPU Hardware**: NVIDIA GeForce GTX 1050 Ti (4GB VRAM).
- **Models Pulled & Ready**:
  - `qwen2.5-coder:7b` — Elite code generation & software engineering.
  - `qwen2.5-coder:3b` — 100% loaded into GPU VRAM with zero CPU bottleneck.
  - `llama3.2:3b` — Fast marketing copy, hooks, and quick drafts.
  - `llama3.1:8b` — Deep reasoning, strategic research, and QA audits.

### 2. Autonomous Engineer Agent & Code Generation Engine
- Added **Engineer Agent** (`ENGINEER_AGENT`) to the WAKE Agent Pipeline.
- Created `POST /api/engineer/code` dedicated endpoint for autonomous script, tool, and code generation.
- Added customized `engineer` chat profile in [`server/chat-profiles.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/server/chat-profiles.js) with precision temperature (`0.08`) and high token output (`1200`).

### 3. Dynamic Model Switcher & Real-time UI Controls
- Integrated dynamic AI Model Switcher into the WAKE top hero banner.
- Allows immediate switching between **Auto (Smart Role Routing)**, **Qwen 2.5 Coder (7B / 3B)**, **Llama 3.2 (3B)**, and **Llama 3.1 (8B)**.
- Real-time display of runtime host (`ichabodcrane` vs `Local`).

### 4. Timeout Hardening & Resilience
- Stream and HTTP client timeouts increased to 45s–60s in [`src/api.js`](file:///C:/Users/justi/WORKSPACE/Active_Projects/wake-engine-v6/src/api.js) to avoid abort drops during initial model warmup.
- All server modules restored and frontend verified passing with clean `npm run build`.
