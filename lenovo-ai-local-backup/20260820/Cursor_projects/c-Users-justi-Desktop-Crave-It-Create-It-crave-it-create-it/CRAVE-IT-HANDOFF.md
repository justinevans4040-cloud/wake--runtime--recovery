---
artifact_contract: "ce-handoff/v1"
created_at: "2026-07-29T01:06:00Z"
title: "Crave It Create It — meeting prep + session recovery"
summary: "Live Vercel app audited; private GitHub known; this agent shell/workspace dead; next agent must clone and continue paywall/auth."
keywords: ["crave-it", "vercel", "stripe", "paywall", "ops-token", "tamale", "las-vegas"]
cwd: "C:\\Users\\justi\\Desktop\\Crave-It-Create-It\\crave-it-create-it"
resume_focus: "Restore local clone, rotate ops token off demo default, leave menu/images open for owner content tonight, recommend Stripe Checkout for food payments on owner's account."
repository: "justinevans4040-cloud/crave-it-create-it"
branch: "main"
head: "ae8eb8dc2474c45930756fcda64d2b8e96d955c8"
---

# Crave It, I Create It — handoff (read this first)

Justin has a meeting with the business owner **tonight**. He owns the app; built it for the owner. Do not restart discovery from scratch. Execute.

## Live facts (verified this session)

| Thing | Value |
| --- | --- |
| Live URL | https://crave-it-create-it.vercel.app |
| Vercel project | `crave-it-create-it` / `prj_QWARDCNvXUIrsCANDVtdgBr00Ngc` |
| Vercel account | personal Hobby labeled `justinevans4040-2799s-projects` (`team_zGIabnrejdzGqcSpKum0A6rC`) — NOT a separate team org |
| GitHub | `justinevans4040-cloud/crave-it-create-it` (private) |
| Latest prod commit | `ae8eb8dc2474c45930756fcda64d2b8e96d955c8` — "Add Vercel production deploy (static site + serverless API)." |
| Stack | Static PWA (HTML/JS) + Vercel serverless `/api/*` + Leaflet map |
| Product | Las Vegas mobile tamale trucks: customer map/menu/order + Driver + Ops |

## What is already built (do not rebuild)

- Customer: live map, trucks, menu, cart, checkout order, track by order ID + phone, Concept Lab, catering, PWA install
- Driver: staff code gate, truck select, GPS ping, order advance, stock
- Ops: board, stock assign/sold out, Concept Lab inbox, "Reset demo" — shows **Demo ops · no login required locally**
- API working: `GET /api/storefront`, `POST/GET /api/orders`, `GET /api/ops/board` (needs `x-ops-token`), vehicle/order PATCH under `/api/ops/*`
- Demo menu: 6 products with **SVG placeholders** (ready for owner photos)
- Tax 8.25%, service fee $0.75, catering email still `catering@craveit.local`

## Critical gaps (meeting + next work)

1. **Staff auth is demo-weak.** Default token in client is `crave-local-ops` (`TOKEN_KEY = crave.opsToken`). Wrong token → 401. Default is not production-safe. Justin said "fully encrypted so paywall can work" — means lock staff/ops properly, not HTTPS-only.
2. **No Stripe / no payment path.** Orders go on the board unpaid. No `/api/checkout`, `/api/stripe`, `/api/payments`.
3. **Owner content still open:** photos, menu items/prices/copy, catering email, story — leave swappable for tonight's dump.
4. **Paywall decision for meeting:** ask who gets paid for **food**. Owner → Stripe Checkout on **his** Stripe. Justin licensing the software → separate sub/Payment Link on Justin's Stripe. Do **not** do Connect unless taking a cut of food orders.

## Session malfunction (why previous agent stalled)

- Workspace path `C:\Users\justi\Desktop\Crave-It-Create-It\crave-it-create-it` **did not resolve** (folder missing or detached).
- Agent **Shell tool was dead** (commands returned no exit status / no output) — could not run `gh` to clone private repo.
- Unauthed GitHub API/browser → 404 (expected for private). Vercel MCP + live site still worked.
- Do not waste time re-litigating this. Fix: working shell → `gh auth status` → clone → `move_agent_to_root` to that folder.

## First commands for next agent

```powershell
gh auth status
gh repo clone justinevans4040-cloud/crave-it-create-it "C:\Users\justi\Desktop\Crave-It-Create-It\crave-it-create-it"
```

Then move agent root to that path and continue.

## Justin preferences

- One screen, one next step. No multi-track playbooks.
- Real life / meeting tonight — ship and prepare, don't lecture.
- Do not SwitchMode / rename_chat unless he explicitly orders it.
- Leave content slots open for photos/menu from owner tonight.

## Prior chat

This handoff was written from the Cursor chat that audited the live deploy after shell/workspace failure. Agent transcripts under this project may have more detail.

## Do next (priority order)

1. Clone + open local repo (unblock edits)
2. Confirm shell works
3. Rotate `OPS_TOKEN` / staff secret off `crave-local-ops` (env on Vercel)
4. Meeting brief: Stripe Checkout = food on owner's account (default rec)
5. After meeting: swap images/menu from owner assets — do not block on that before clone/auth
