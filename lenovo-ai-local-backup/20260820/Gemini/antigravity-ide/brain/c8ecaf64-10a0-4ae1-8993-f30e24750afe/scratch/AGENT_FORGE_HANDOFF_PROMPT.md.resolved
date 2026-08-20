# AGENT FORGE — CURSOR / CODEX HANDOFF PROMPT

Paste this entire prompt into Cursor or Codex. Do not summarize or shorten it.

---

## TASK

Perform a **CSS-only visual overhaul** of the file:

```
C:\Users\justi\OneDrive\Desktop\AGENT_FORGE_v2_APEX.html
```

A safe fallback exists at:
```
C:\Users\justi\OneDrive\Desktop\Agent_ Forge_Founder_last_ aprroved.html
```

**DO NOT touch any HTML structure or JavaScript.** Only the `<style>` block (lines 8–253) and specific text content listed below.

---

## VISUAL TARGET

The aesthetic must match **high-end sci-fi game UI / military HUD**. Reference: think Star Citizen HUD, Cyberpunk 2077 menu, TRON interface. Key characteristics:

- **Deep black void** background (`#000308`) — not dark grey, actual near-black
- **Animated hex grid** overlay (CSS or canvas) — faint cyan lines
- **Glowing card borders** — not flat lines. Cards must have a faint cyan/blue glow, stronger on hover
- **HUD corner bracket** decorations on all major cards (CSS `::before`/`::after` pseudo-elements — L-shaped brackets in ember orange `#FF6A1A` at corners)
- **Scanline animation** — a subtle moving scan line across the full page (slow, nearly invisible, like a CRT refresh)
- **Rotating conic gradient background** — slow 60s rotation, deep navy tones only, no bright colors
- **Topbar** — floating pill, border glows ember `#FF6A1A`, backdrop blur, sticky
- **Nav tabs** — look like HUD mode selectors. Active tab: ember glow, bottom border accent line
- **Cards** — `backdrop-filter: blur(20px)`, dark glass, `rgba(6,10,20,0.92)` fill, `1px solid rgba(59,167,255,0.15)` border, `box-shadow` with `rgba(59,167,255,0.08)` outer glow
- **Buttons** — no flat colors. All buttons have glow on hover. Primary = electric blue glow. Ember buttons = orange glow.
- **Typography** — JetBrains Mono for all headers, labels, nav, code. Inter for body text. Already loaded via Google Fonts.
- **Zero emojis** — replace all remaining emojis (🔐, 📁, 👑, 🔒, ⚡, 🌑, ⛔, 📋, 🔥, 💾, ✕, 📤, 🗑) with clean SVG icons or text labels.

---

## COLOR TOKENS (LOCKED — DO NOT CHANGE)

```css
--bg: #000308;
--ember: #FF6A1A;
--blue: #3BA7FF;
--green: #2DD4A8;
--purple: #9B7BFF;
--yellow: #FFB020;
--red: #FF4D5A;
--gold: #FF6A1A;
--text: #F2F7FF;
--muted: #6B8EAE;
--mono: 'JetBrains Mono', monospace;
```

---

## SPECIFIC CSS REQUIREMENTS

### Background System
```css
/* Rotating space bg */
.forge-bg-spin {
  animation: fgSpin 60s linear infinite;
  background: conic-gradient(from 0deg at 30% 40%,
    #000308 0deg, #010A1A 60deg, #020D20 130deg,
    #000B18 200deg, #000308 260deg, #010A1A 320deg, #000308 360deg);
}

/* Hex grid - subtle */
.forge-bg-grid {
  background-image: 
    linear-gradient(rgba(59,167,255,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59,167,255,0.04) 1px, transparent 1px);
  background-size: 48px 48px;
}

/* Scanline sweep */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  background: linear-gradient(transparent 50%, rgba(59,167,255,0.012) 50%);
  background-size: 100% 4px;
  pointer-events: none;
  z-index: 9999;
  animation: scanMove 8s linear infinite;
}
@keyframes scanMove {
  0% { background-position: 0 0; }
  100% { background-position: 0 100vh; }
}
```

### Card System with HUD Corners
```css
.card {
  position: relative;
  background: linear-gradient(160deg, rgba(8,14,28,0.95), rgba(3,6,14,0.97));
  border: 1px solid rgba(59,167,255,0.15);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  box-shadow: 0 0 30px rgba(59,167,255,0.05), 0 20px 60px rgba(0,0,0,0.7);
  overflow: hidden;
}

/* HUD corner brackets — ember orange L-shapes */
.card::before,
.card::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  border-color: rgba(255,106,26,0.5);
  border-style: solid;
  z-index: 2;
}
.card::before {
  top: 8px; left: 8px;
  border-width: 2px 0 0 2px;
}
.card::after {
  bottom: 8px; right: 8px;
  border-width: 0 2px 2px 0;
}

/* Card hover — blue glow intensifies */
.card:hover {
  border-color: rgba(59,167,255,0.3);
  box-shadow: 0 0 50px rgba(59,167,255,0.1), 0 20px 60px rgba(0,0,0,0.7);
  transition: all 0.3s ease;
}
```

### Topbar
```css
.topbar {
  background: rgba(2,5,14,0.95);
  border: 1px solid rgba(255,106,26,0.25);
  box-shadow: 0 0 60px rgba(255,106,26,0.08), 0 0 20px rgba(255,106,26,0.04);
  backdrop-filter: blur(30px);
}
```

### Nav Tabs — HUD mode selectors
```css
.nav-tabs {
  background: rgba(2,5,12,0.85);
  border: 1px solid rgba(59,167,255,0.1);
  backdrop-filter: blur(20px);
}

.nav-tab {
  color: rgba(107,142,174,0.7);
  font-family: 'JetBrains Mono', monospace;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 10px;
  font-weight: 700;
  border-bottom: 2px solid transparent;
  border-radius: 8px;
  transition: all 0.2s;
}

.nav-tab.active {
  color: #FF6A1A;
  background: rgba(255,106,26,0.08);
  border-color: rgba(255,106,26,0.3);
  box-shadow: 0 0 20px rgba(255,106,26,0.1);
}

.nav-tab:hover:not(.active) {
  color: #F2F7FF;
  background: rgba(59,167,255,0.06);
}
```

### Buttons
```css
.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 20px rgba(59,167,255,0.2);
}
.btn.ember:hover {
  box-shadow: 0 4px 20px rgba(255,106,26,0.25);
}
.btn.primary:hover {
  box-shadow: 0 4px 20px rgba(59,167,255,0.3);
}
```

### Form inputs
```css
textarea, input[type=text], select {
  background: rgba(4,8,16,0.9);
  border: 1px solid rgba(59,167,255,0.2);
  color: #F2F7FF;
  font-family: 'JetBrains Mono', monospace;
}
textarea:focus, input[type=text]:focus, select:focus {
  border-color: #FF6A1A;
  box-shadow: 0 0 0 2px rgba(255,106,26,0.1);
  outline: none;
}
```

---

## HERO COPY CHANGES

In the `#tab-reference` section, find and replace the hero text:

**FIND:**
```html
<div class="eyebrow">Command Core</div>
<h2>Build the <span class="accent">Monster</span><br>One Clean Module at a Time</h2>
<p class="lede">Your live console for agentic prompting inside WAKE...</p>
```

**REPLACE WITH:**
```html
<div class="eyebrow">Forgefront Systems // Prompt Engineering Console</div>
<h2>Engineer the <span class="accent">Agent.</span><br>Ship the Product.</h2>
<p class="lede">A precision-grade environment for designing, validating, and deploying agentic prompt architecture across the WAKE ecosystem. Each module is structured, versioned, and production-ready — from raw directive to deployable agent package.</p>
```

**ALSO replace the chips section:**
```html
<div class="chips">
  <div class="chip">Role-Defined Architecture</div>
  <div class="chip">Constraint-Driven Logic</div>
  <div class="chip">Modular Output Schema</div>
  <div class="chip">Live Sandbox Testing</div>
  <div class="chip">Vault-Protected Deployment</div>
  <div class="chip">THE VALE // Tier 0</div>
</div>
```

**ALSO replace the terminal body:**
```
DIRECTIVE → ARCHITECTURE → FORGE → VALIDATE → DEPLOY → SCALE
```

---

## EMOJI REPLACEMENTS

Find and replace all emojis with clean text or SVG alternatives:

| Emoji | Replace With |
|-------|-------------|
| 🔐 | `[SEALED]` or lock SVG |
| 📁 | `[DIR]` |
| 👑 | `[APEX]` |
| 🔒 | `[LOCK]` |
| ⚡ | `[SYS]` |
| 🌑 | `[DARK]` |
| ⛔ | `[RESTRICTED]` |
| 📋 | `Copy` |
| 🔥 | `Test` |
| 💾 | `Save` |
| ✕ | `✕` (keep as-is, it's not an emoji) |
| 📤 | `Export` |
| 🗑 | `Clear` |

---

## WHAT TO DELIVER

1. Modified `AGENT_FORGE_v2_APEX.html` — CSS replaced, hero copy updated, emojis removed
2. Open it in the browser and confirm it looks like a premium sci-fi engineering console
3. The fallback file must remain **untouched**

---

## WHAT NOT TO DO

- Do NOT change any JavaScript
- Do NOT change the HTML tab structure or IDs
- Do NOT change any data/content except the hero copy and emojis listed above
- Do NOT add new dependencies or CDN links beyond what's already in the file
- Do NOT simplify the design — it must be MORE impressive than what's there now, not less
