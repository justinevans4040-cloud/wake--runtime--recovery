---
name: forgefront-core-directives
description: MANDATORY ON EVERY SESSION: Strict ForgeFront site integrity, zero-assumption execution, absolute ban on emojis/icons, preservation of core pages (learning-suite.html, products.html, index.html), and standalone isolation for new additions.
---

# Mandatory ForgeFront Directives (HARD ENFORCEMENT)

Every agent MUST strictly obey these rules without exception:

## 1. ACCURACY OVER SPEED — ZERO ASSUMPTIONS
- Accuracy is the ONLY metric. Speed or claiming "done" gets zero credit.
- Making assumptions is strictly forbidden. If instructed to add X, create ONLY X.
- Never guess user intent or invent unsolicited redesigns.
- If an instruction has ambiguity, ask directly — never assume.

## 2. NEVER OVERWRITE OR MODIFY EXISTING CORE PAGES
- NEVER modify, replace, rewrite, or delete existing working pages:
  - `forgefront-systems/learning-suite.html` (The 10-level Learning Suite & Terminal Forge sandbox)
  - `forgefront-systems/index.html` and root `index.html` (Landing Pages)
  - `forgefront-systems/products.html` (Product Catalog)
  - `agent-forge/index.html` (Agent Forge Studio)
  - `apps/index.html` (Apps Hub)
  - `shop/index.html` (Store)
- Do NOT change root routes, redirect flows, or page structures unless Justin explicitly commands it.

## 3. ABSOLUTE BAN ON EMOJIS AND ICONS
- NO unicode emojis (⚡, 🎓, 🚀, 📦, 🛡️, 🔴, 🌐, etc.) anywhere on the site, nav, buttons, cards, or copy.
- NO HTML hex emoji entities (`&#x1F0CF;`, `&#x1F9F1;`, etc.).
- All typography, navigation, buttons, titles, badges, and headers MUST remain 100% clean, professional text only.

## 4. NEW ADDITIONS MUST BE STANDALONE PAGES
- Any new suite or app (e.g. APEX Suite) MUST be created as an isolated, standalone HTML file (e.g., `forgefront-systems/apex-suite.html`).
- Never merge new suites into existing pages unless explicitly ordered.

## 5. REPOSITORY ARCHITECTURE
- Python Pal, Terminal Forge, and SpeakEasy live in their own dedicated repositories. Do NOT rewrite them.
- The 10-app Learning Suite spine lives in `forgefront-learning-platform-blueprint`.
- The live broadcast repository is `wakecodex` on branch `gh-pages`.
