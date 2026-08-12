# QRA Super Agents — START HERE

This pack is designed for WAKE Forge productization: high-performance agents, maximum guardrails, and modular personalities customers can build a la carte.

## What You Already Have

- `activation_manifest.json` — scenario router and lead/support agent assignment
- `qra_super_roster.json` — canonical super-agent registry
- `work-the-road-playbook.md` — founder execution and scale loop
- `upgraded-profiles/*.super.profile.json` — drop-in upgraded profile set

## New Forge Productization Assets

- `forge-product-pack/agent_backstories.json` — creative lore + persona layers for each agent
- `forge-product-pack/modular_attribute_catalog.json` — modular attribute system with value scoring
- `forge-product-pack/offer_blueprints.md` — sellable packages, pricing logic, upsell paths
- `forge-product-pack/customer_persona_loadouts.json` — prebuilt bundles by buyer type
- `forge-product-pack/agent_config_template.json` — app-ready template for custom builds
- `forge-product-pack/forge_visual_system.json` — high-tech electronic ember design tokens/spec
- `forge-product-pack/front_system_modules.json` — modular frontend module catalog
- `forge-product-pack/forge_theme_tokens.css` — drop-in CSS theme token starter
- `forge-product-pack/graphics_prompt_library.md` — reusable prompts for consistent asset generation
- `forge-product-pack/reference_style_manifest.json` — official style lock using your provided image references
- `forge-product-pack/linkedin_ai_business_launch.md` — LinkedIn go-to-market plan for AI-driven positioning
- `forge-product-pack/linkedin_content_bank.json` — post templates and monthly content mix
- `forge-product-pack/forgefront_ai_offer_stack.json` — LinkedIn lead-to-offer monetization ladder
- `forge-product-pack/linkedin_20_post_pack.md` — 20 ready-to-post LinkedIn posts with CTA and image pairing
- `forge-product-pack/linkedin_30_day_schedule.csv` — 30-day calendar (Las Vegas / `America/Los_Angeles`) with dates, times, and image pairing keys
- `forge-product-pack/prompt_framework_5part.json` — machine-readable 5-part prompt spec (role, objective, context, constraints, output)
- `forge-product-pack/prompt_framework_5part.md` — human-readable framework + drills
- `forge-product-pack/assets/five-part-prompt-framework.png` — infographic asset (portable copy)

## Fast Activation (Internal)

1. Choose scenario in `activation_manifest.json`.
2. Load matching lead/support agents from `qra_super_roster.json`.
3. Apply profile from `upgraded-profiles/`.
4. Apply modular attributes from `modular_attribute_catalog.json`.
5. Add personality layer from `agent_backstories.json`.

## Fast Product Build (Customer-Facing)

1. Pick customer persona loadout from `customer_persona_loadouts.json`.
2. Adjust modular attributes (tone, aggressiveness, creativity, compliance strictness).
3. Export final config with `agent_config_template.json`.
4. Attach package tier from `offer_blueprints.md`.

## Guardrail Reminder

Even for "dangerous on purpose" positioning, keep hard-stop gates active for:

- Irreversible actions
- Security exposure
- Legal/compliance commitments
- Unknown blast radius

No exceptions without explicit human approval owner and rollback path.
