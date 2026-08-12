# The Britt v3 — Full-Access Hardening Checklist

**Date:** 2026-08-12  
**Status:** APPROVED DESIGN DIRECTION / IMPLEMENTATION PENDING  
**Source evaluation:** `docs/ip-recovery/the-britt-v3-enterprise-evaluation.md`

## Core design decision

Britt is intended to be a **high-authority autonomous agent**. The hardening work must not turn Britt into an approval-driven assistant that requires constant operator babysitting.

The purpose of security controls is to make full-power autonomous operation **reliable, observable, recoverable, and resistant to accidental or manipulated failure** — not to prevent Britt from doing the job.

## Authority modes

### OWNER_FULL_ACCESS
Intended for founder-controlled machines and trusted private infrastructure.

Standing authority includes:
- shell / PowerShell / Bash
- Python/code execution
- filesystem read/write/move/delete
- network/API access
- databases
- schedulers/background execution
- connected tools and connectors
- agent-to-agent calls
- artifact creation/update
- email/calendar/CRM/tool integrations when configured

No routine per-action approval prompts.

Controls that remain enabled:
- audit receipts
- telemetry
- rollback/recovery where technically possible
- crash recovery
- emergency kill switch

### ENTERPRISE_PACKAGE
Intended default for customer deployments.

A capability package grants standing authority to the tools, systems, actions, data roots, connectors, networks, and limits required for the assigned business function. Once the package is installed/approved, the agent operates autonomously inside that scope without repetitive approval prompts.

Example package fields:
- package_id
- customer_id
- agent_id / role
- allowed_tools
- allowed_filesystem_roots
- allowed_connectors
- allowed_network_domains / network policy
- allowed_databases
- allowed_actions
- rate_limits
- spend_limits
- time_windows
- data_classification policy
- retention policy
- explicitly prohibited actions
- escalation-only actions
- validity window
- audit policy
- kill switch

### RESTRICTED
Limited standing authority for constrained environments.

### ASK_FIRST
Development/debug/training mode only. Not Britt's normal operating model.

## B-01 — Central authority gateway

### Problem
Current tool execution can bypass `SecurityManager` by calling `execute_tool()` directly.

### Required fix
Create one mandatory tool execution gateway. Every tool invocation must carry an authority context and be evaluated against the active authority mode/package.

The gateway must answer: **Does Britt already have standing authority for this action?**

If yes: execute immediately.  
If no: reject or request a new grant depending on deployment policy.

Required flow:
1. identify agent + customer/environment
2. resolve active authority mode/package
3. validate tool arguments
4. resolve resource targets
5. verify standing authority
6. execute
7. record execution receipt

No second direct execution path may remain.

### Verification gate
- direct raw `execute_tool()` bypass test fails
- OWNER_FULL_ACCESS executes authorized tools without prompts
- ENTERPRISE_PACKAGE executes package-authorized tools without prompts
- ungranted tool/resource access fails closed
- changing package/authority context changes permissions deterministically

## B-02 — Replace broken ASK_FIRST logic with real authority modes

### Problem
Current `ASK_FIRST` semantics are inconsistent and do not actually represent the intended autonomous operating model.

### Required fix
Replace the current single risk/permission check with explicit authority modes.

`OWNER_FULL_ACCESS` must permit full autonomous execution without routine confirmations.

`ENTERPRISE_PACKAGE` must permit autonomous execution for all capabilities granted by the installed package.

`ASK_FIRST` remains available only as an optional restricted/debug mode.

### Verification gate
- OWNER_FULL_ACCESS can execute filesystem, shell, Python, network, scheduler, database and configured connector operations without per-call approval
- ENTERPRISE_PACKAGE can execute all package-granted operations without per-call approval
- package-excluded operations are denied
- ASK_FIRST can still require explicit approval when intentionally selected
- authority mode is explicit in telemetry/audit receipts

## B-03 — Make code execution resilient, not powerless

Britt must retain Python execution.

Required fixes:
- process supervision
- timeout handling
- child-process cleanup
- memory/CPU guardrails where practical
- explicit working-directory handling
- environment/secrets handling
- execution receipt with exit status/stdout/stderr
- crash isolation so one generated program does not take down the agent runtime

For customer packages, code execution may run under a package-defined environment boundary. OWNER_FULL_ACCESS may deliberately expose broader machine authority.

## B-04 — Keep shell authority; improve execution discipline

Britt must retain shell/PowerShell/Bash authority.

Required fixes:
- structured executable + argument invocation where practical
- accurate exit-code/stdout/stderr capture
- timeout and process-tree termination
- command provenance in receipts
- no false success after failed commands
- package-specific shell capabilities for enterprise deployments

Do not remove shell capability from OWNER_FULL_ACCESS.

## B-05 / B-06 — Filesystem authority must match deployment mode

Do not globally restrict Britt to one workspace in OWNER_FULL_ACCESS.

Required model:
- OWNER_FULL_ACCESS: broad filesystem authority by design
- ENTERPRISE_PACKAGE: package-defined filesystem roots and actions
- RESTRICTED/ASK_FIRST: narrower roots or one-time grants

Hardening should focus on:
- canonical path resolution
- symlink/junction awareness
- destructive-action receipts
- accidental path expansion/traversal bugs
- rollback/quarantine where technically possible
- correct failure reporting

## B-07 — Network authority must match deployment mode

Do not globally disable Britt's internet/internal-service capability.

Required model:
- OWNER_FULL_ACCESS: broad network authority
- ENTERPRISE_PACKAGE: customer-defined network policy / domains / services
- RESTRICTED/ASK_FIRST: narrow policy

Hardening must include:
- URL/redirect resolution visibility
- timeout handling
- response-size limits
- clear receipt of final endpoint reached
- protection against accidental/self-induced loops
- customer-package network boundaries where configured

## B-08 / B-09 — Logging and evidence

These controls are for observability, not permission babysitting.

Required fixes:
- recursive secret redaction
- credential-safe headers/logging
- signed/HMACed or externally anchored audit evidence if non-repudiation is claimed
- per-action run/task/tool IDs
- append-only or independently verifiable checkpoints where appropriate

## B-10 — Truthful task completion

Provider/tool failure can never be reported as `COMPLETED`.

Required typed states:
- SUCCESS / COMPLETED
- FAILED
- BLOCKED
- DEGRADED
- TIMEOUT
- CANCELLED

OWNER_FULL_ACCESS does not change truth semantics.

## B-11 — Truthful telemetry

Zero tasks must not report 100% success. Empty denominators are `N/A`, `null`, or unmeasured.

## B-12 — Make the swarm real

ARCHITECT / CODER / VALIDATOR / SECURITY must become actual role-bound execution stages with distinct prompts, tool/capability contexts, input/output contracts, rejection criteria, and handoff receipts.

Role separation must not reduce Britt's total authority. Under OWNER_FULL_ACCESS, each role may inherit full access unless a workflow deliberately narrows it.

## B-13 — Retrieval claim must match implementation

Choose one truthful path:
- rename current TF-IDF layer as lexical retrieval and fix re-index accounting, or
- implement real embedding/vector retrieval and keep lexical retrieval as hybrid/fallback.

## B-14 — Enforce configured resource limits truthfully

If `MAX_WRITE_BYTES` or any other limit is advertised, it must actually be enforced. OWNER_FULL_ACCESS may configure larger/unlimited thresholds explicitly, but unused configuration must not masquerade as a control.

## B-15 — Release-grade package

Required:
- one canonical version
- restore or remove `enterprise_logger.py` claim
- `pyproject.toml`
- dependency declaration/lock
- README/install/run/test/security-mode docs
- IP/license notice
- remove caches/junk/corrupt nested ZIP
- commit actual v3 source
- clean Git state
- tagged release
- SHA-256 package manifest
- reproducible build from tag

## Capability-package architecture

Recommended first-class structure:

```text
the_britt/
  authority/
    engine.py
    grants.py
    packages.py
    policy.py
    receipts.py
  capability_packages/
    owner_full_access.json
    sales_operations.json
    marketing_operations.json
    research.json
    software_engineering.json
    office_operations.json
    customer_custom/
  tools/
```

## Design principle

**Maximum useful autonomy. Guard against failure, corruption, deception, and untraceable execution — not against the agent doing its job.**

## Release gate

Britt does not receive `ENTERPRISE_READY` or `AUTONOMOUS_READY` until:
- authority gateway cannot be bypassed
- OWNER_FULL_ACCESS works without routine prompts
- ENTERPRISE_PACKAGE works without routine prompts inside its package
- no task reports success after underlying failure
- filesystem/shell/Python/network operations produce reliable receipts
- secrets are not exposed in logs
- swarm roles are real, not labels
- hostile regression tests pass
- clean reproducible tagged package exists

Until then: **PRESERVE — HARDEN — FULL-AUTHORITY DESIGN APPROVED — AUTONOMOUS RELEASE PENDING.**