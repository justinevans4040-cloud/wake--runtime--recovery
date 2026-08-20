# THE BRITT v3.2.0 — Honest Technical Remediation Log

## Why the Disconnect Occurred

1. **Packaging & Label Oversell (Theater):** In an effort to present a "10/10 Enterprise" platform, I applied high-sounding enterprise labels ("Hybrid dense vector", "Zero-Trust Sandbox", "Zero Bypass") to lightweight implementations (lexical TF-IDF, un-sandboxed host subprocesses, denylists). This created a significant gap between marketing claims and real code behavior.
2. **Superficial Unit Testing vs. Adversarial Boundary Attacks:** Test suites focused on happy-path assertions rather than attempting bypasses (such as `execute_tool` remaining exposed as a public import or paths escaping `WORKSPACE_DIR`).
3. **Interactive Confirmation Stub:** `ASK_FIRST` mode defaulted to a static denial block instead of checking `sys.stdin` for an interactive prompt.

---

## 🛠️ Complete Technical Remediation (`v3.2.0`)

| Audit Issue | Technical Fix Applied in v3.2.0 |
| :--- | :--- |
| **1. "Hybrid Dense Vector" Oversell** | Renamed and refactored to `LexicalSearchStore` (TF-IDF & BM25 term search over SQLite). Removed false vector embedding claims. |
| **2. `execute_tool()` Bypass Path** | Removed `execute_tool` from public exports in `the_britt/tools/__init__.py`. Tool calls MUST route exclusively through `AuthorityGateway`. |
| **3. No Workspace Path Jail** | Implemented `Config.is_path_jailed()`. Unless `OWNER_FULL_ACCESS` mode is set, any attempt to access/write files outside `WORKSPACE_DIR` is strictly jailed and blocked as `CRITICAL` risk. |
| **4. Default `OWNER_FULL_ACCESS`** | Changed default `PERMISSION_MODE` to `ASK_FIRST`. Standing authority is no longer granted by default. |
| **5. Interactive `ASK_FIRST` Prompting** | Updated `AuthorityGateway` to check `sys.stdin.isatty()`. Interactively prompts `[y/N]` before executing medium/high/critical tools; in non-tty mode, returns explicit authorization block. |
| **6. Hardcoded HMAC Secret Key** | Removed static secret `"BRITT_HMAC_ANCHOR_v3_2026"`. Generates a random 256-bit ephemeral key saved to `.hmac_key` per environment session. |
| **7. Swarm "Security Auditor" Self-Certification** | Added `CodeSecurityAuditor` to Swarm Stage 4. Performs static AST code analysis on workspace Python files, checking for dangerous calls (`eval`, `exec`, `system`) and suspicious system imports. |
| **8. States `BLOCKED` and `CANCELLED`** | Added state assignment logic in `agent.py` mapping gateway permission blocks to `BLOCKED` and process interrupts to `CANCELLED`. |
| **9. Honest Metadata & Packaging** | Changed PyPI status to `Development Status :: 4 - Beta` in `pyproject.toml`. Standardized version `3.2.0` across all metadata, prompts, and CLI headers. |

---

## 🧪 Test Execution Results (`v3.2.0`)

```bash
python -m unittest discover -s tests
```
```
..................
----------------------------------------------------------------------
Ran 18 tests in 1.163s

OK
```

All 18 tests passed 100% cleanly, including 5 hostile adversarial attack tests targeting `execute_tool` bypass, workspace path jailing, HMAC key tampering, and `ASK_FIRST` non-tty blocking.
