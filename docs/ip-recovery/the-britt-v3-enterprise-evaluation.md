# The Britt v3 Enterprise Package — Recovery / Evaluation

**Date:** 2026-08-11  
**Source:** user-provided `TheBritt_v3_Enterprise_Package.zip`  
**Source SHA-256:** `19c0b2ac9a0bf57beffecf1f15e690f6ab674ea7f56a3e13391796a6e1c62f83`  
**Source size:** 100,946 bytes  
**Evaluation status:** REAL IMPLEMENTATION / TEST-BACKED LOCALLY / NOT ENTERPRISE-READY

## Inventory

- 18 Python source files under `the_britt/`
- 6 test modules
- 18 discovered tests
- 1,609 Python source lines
- 68 functions/methods
- 11 classes
- SQLite memory and local TF-IDF retrieval store
- autonomous agent runner
- 4-stage swarm wrapper
- file / shell / Python-code / HTTP / download / scheduler tool registry
- SHA-256 chained audit ledger
- telemetry JSON store
- background daemon

The package also contains Python bytecode caches, a minimal `.git` directory, and an embedded file also named `TheBritt_v3_Enterprise_Package.zip` that is only a truncated ZIP header sequence and is not a valid nested archive.

The user-described `enterprise_logger.py` is **not present** in the supplied package.

No `pyproject.toml`, `setup.py`, `setup.cfg`, `requirements*.txt`, README, or license is present at package root.

The embedded `.git` repository points to commit `800901a3b570a73e88d976822990e73480bc6e97` (`Initial commit`), but `git status` shows `the_britt/`, `tests/`, and the nested ZIP as untracked. Therefore the supplied v3 source is not committed in that embedded repository.

## Fresh verification

Executed with `THE_BRITT_DATA_DIR` and `THE_BRITT_WORKSPACE` redirected to disposable sandbox directories and `THE_BRITT_PERMISSION_MODE=ASK_FIRST`.

- `python -m compileall -q the_britt tests` — **PASS**
- `python -m pytest -q tests` — **18 passed in 3.80s**

This proves the supplied unit/adversarial suite passes in the audit environment. It does not prove the suite covers the dangerous execution boundaries below.

## Strong / Real Components

1. The package is functional Python, not placeholder documentation.
2. SQLite task/memory state exists and basic CRUD tests pass.
3. Audit-ledger chaining detects simple retroactive payload modification.
4. Tool timeout and output truncation tests pass.
5. File-tool, memory, telemetry and retrieval tests pass.
6. Ollama failure returns structured output instead of crashing.
7. CLI, daemon, swarm wrapper, tools, telemetry, memory, and retrieval layers are all implemented.

## Critical / Stop-Ship Findings

### B-01 — Security policy is not actually enforced at the tool boundary

`the_britt.tools.execute_tool()` directly invokes registered functions without calling `SecurityManager`. Any caller that reaches `execute_tool` bypasses the risk classifier and audit policy entirely.

Fresh probe in `ASK_FIRST` mode successfully used direct `execute_tool('write_file', ...)` to write outside the configured workspace.

### B-02 — `ASK_FIRST` is not ask-first

`BrittAgent.run()` blocks only when both conditions are true:

- risk is `CRITICAL`
- permission mode equals `ASK_FIRST`

`HIGH` and `MEDIUM` actions execute automatically. There is no actual confirmation callback/prompt. Therefore delete operations, scheduling, arbitrary code execution, HTTP requests, and most shell commands are not founder-confirmed in `ASK_FIRST` mode.

Default permission mode is `AUTOMATION_MODE`, so even `CRITICAL` actions are not blocked by this branch.

### B-03 — Python execution is called a sandbox but is not sandboxed

`execute_python_code()` writes user/model-provided code to a temporary `.py` file and launches it with the same Python interpreter and user privileges.

There is no filesystem sandbox, network isolation, OS capability restriction, seccomp/container boundary, resource memory cap, child-process-tree control, or workspace-only restriction.

Security classification currently treats `execute_python_code` as `MEDIUM`.

### B-04 — Arbitrary shell execution is available

`run_command()` invokes PowerShell with `-ExecutionPolicy Bypass -Command <string>` on Windows and `/bin/bash -c <string>` on POSIX.

The classifier depends on a small substring denylist. Anything not matched remains `MEDIUM` and executes automatically even in `ASK_FIRST`.

### B-05 — Sensitive file reads are classified LOW and not path-gated

`read_file`, `list_dir`, `search_files`, and `file_diff` do not enforce workspace containment or `is_path_safe` before reading.

`SecurityManager.classify_risk('read_file', ...)` always returns `LOW`.

Fresh Linux probe:

- `/etc/passwd` classified **LOW**
- `read_file('/etc/passwd')` returned its content successfully

Equivalent user-readable secrets on Windows (SSH keys, app config, credential files, cloud tokens, project secrets) would not be protected by the current architecture.

### B-06 — Write/delete safety is denylist-based, not workspace containment

`Config.is_path_safe()` blocks a few known system paths/markers. It does not require targets to stay under `WORKSPACE_DIR`.

Fresh probe confirmed an absolute path outside the workspace was considered safe and writable.

This also affects deletion and downloaded-file destinations.

### B-07 — HTTP tool has SSRF / local-network reachability exposure

`http_request()` accepts arbitrary URLs and headers. There is no scheme/host allowlist, localhost/private-network restriction, redirect policy, or response-size streaming cap beyond post-read string truncation.

The tool can potentially reach local services or cloud/network metadata available to the host process.

### B-08 — Audit redaction is shallow

`redact_sensitive_args()` redacts only top-level argument keys. Nested credentials are preserved.

Fresh probe:

`{'headers': {'Authorization': 'Bearer SUPERSECRET'}}`

remained unredacted.

This matters directly for `http_request(headers=...)` and similar nested structures.

### B-09 — Audit ledger is tamper-evident only, not non-repudiable

The SHA-256 chain is useful for accidental/simple tamper detection, but it is unkeyed and stored in a normal writable file. An actor with write access can rewrite the full chain and recompute hashes.

Therefore the current claim of enterprise non-repudiation is too strong. A signed/HMACed/WORM or externally anchored ledger is required for that claim.

### B-10 — Provider failure is reported as task COMPLETED

Fresh probe forced Ollama to an unreachable port. `LLMEngine` returned an error string as normal `content`; because that content is non-empty and has no tool calls, `BrittAgent.run()` treated it as a final answer and returned:

`status: COMPLETED`

while the result itself was `[LLM Provider Error]: Could not reach Ollama ...`.

This is a direct zero-theater failure.

### B-11 — Telemetry reports 100% success before any tasks run

Fresh empty telemetry store returned:

`success_rate_percent: 100.0`

with `total_tasks: 0`.

This should be `null`, `N/A`, or otherwise explicitly unmeasured.

### B-12 — Swarm role definitions are not applied

`SWARM_ROLES` defines ARCHITECT/CODER/VALIDATOR/SECURITY prompts but is never referenced by the actual execution path.

All three agent execution stages instantiate the same `BrittAgent` and same global `SYSTEM_PROMPT`; stage differences are only prefixes added to task text.

The "SECURITY" stage does not run a security agent at all; it only calls audit-ledger integrity verification.

Therefore the package has a sequential multi-pass wrapper, but not a genuinely role-bound four-agent swarm as currently described.

### B-13 — Retrieval layer is lexical TF-IDF, not a vector/embedding store

`VectorStore` stores documents and token document counts in SQLite and calculates a simple lexical TF-IDF-like score.

No embedding vector column or Gemini embedding call exists in the supplied implementation despite the docstring mentioning optional Gemini embeddings.

Also, updating an existing document increments term `doc_count` again without decrementing previous vocabulary counts, causing IDF drift over repeated re-indexing.

### B-14 — Configured write limit is unused

`Config.MAX_WRITE_BYTES` is defined as 50 MB but no supplied write path enforces it.

### B-15 — Packaging/provenance is not release-grade

- package declares CLI/system prompt `v3.0`, while `the_britt.__version__` is `2.0.0`
- user-described `enterprise_logger.py` missing
- no dependency manifest / install metadata / README / license
- `.pyc` and `__pycache__` included
- embedded `.git` does not track the v3 code
- invalid nested ZIP-header artifact included

## Bottom-line classification

**What it is:** a real autonomous Python agent framework with persistent memory, tool execution, basic RAG/search, telemetry, daemon scheduling, audit logging, and a sequential architect/coder/validator flow.

**What it is not yet:** a safe enterprise autonomous agent runtime.

The most valuable parts to preserve are the agent/tool interface, memory schema, test suite, telemetry structure, audit-ledger concept, CLI/daemon packaging idea, and sequential orchestration skeleton.

The most important repairs are centralized fail-closed authorization, true workspace containment, sandboxed command/code execution, safe network policy, recursive secret redaction, truthful failure/completion semantics, signed audit evidence, actual role-bound swarm execution, and release-grade packaging.

## Recommended disposition

**PRESERVE — HARDEN — DO NOT DEPLOY AUTONOMOUSLY YET.**

This package is materially more complete than a persona-only agent, but should run in `ASK_FIRST` only after `ASK_FIRST` is redesigned to actually require confirmation for all consequential tools. Until then, autonomous daemon/swarm execution should remain disabled outside an isolated test environment.
