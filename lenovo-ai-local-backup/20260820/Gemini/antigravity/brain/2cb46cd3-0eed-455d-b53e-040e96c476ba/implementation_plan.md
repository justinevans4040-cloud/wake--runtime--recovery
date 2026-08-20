# Comprehensive Rebuild: The Next-Gen Cellular Sales (Verizon Premier Retailer) Web Platform

Rebuilding `cellularsales.com` into a modern, customer-first digital telecom experience featuring 2026 flagship hardware, a unified real-time billing state engine, instant multi-line plan builder, omni-channel store inventory & fast-pass check-in, TradeEasy instant valuation, 5G Home bandwidth matcher, and a dedicated Verizon Business fleet engine.

---

## User Review Required

> [!IMPORTANT]
> **Complete Scope & Architecture**:
> - Built with Vite, ES Modules, and a modular Vanilla CSS Design System with zero external bloat.
> - High-performance reactive state engine (`src/js/state.js`) synchronizing plans, devices, trade-ins, and bill calculations across all views in real time.
> - Full 2026 flagship lineup (iPhone 17 series / iPhone Air, Galaxy S26 series / Z Fold7, Pixel 11 series, Apple Watch Ultra 3, Galaxy Watch8).

---

## Architecture & File Structure

```
cellular-sales-modern/
├── index.html                   # High-performance semantic application layout
├── package.json                 # Project configuration & Vite tooling
├── vite.config.js               # Dev server and production bundler config
├── src/
│   ├── css/
│   │   ├── variables.css        # Verizon brand tokens (#EE0000, charcoal, elevation, typography)
│   │   ├── base.css             # Fluid layout, typography, animations, resets
│   │   ├── components.css       # Buttons, cards, modals, sliders, tooltips, drawer, toggles
│   │   └── modules.css          # Plan builder, comparison matrix, store inventory, trade wizard
│   ├── data/
│   │   ├── plans.json           # 2026 Verizon Unlimited Welcome, Plus, Ultimate & $10 perks
│   │   ├── devices.json         # 2026 Flagship smartphones, watches, tablets, specs & promos
│   │   ├── stores.json          # Nationwide Cellular Sales retail locations & live inventory
│   │   ├── tradein.json         # TradeEasy valuation matrix & carrier promo credits
│   │   └── business.json        # My Biz Plan & Enterprise connectivity packages
│   └── js/
│       ├── state.js             # Central reactive state engine & live bill calculator
│       ├── planBuilder.js       # Multi-line interactive plan & perk customizer
│       ├── deviceCatalog.js     # Device explorer, filter, color/storage picker & financing switch
│       ├── deviceCompare.js     # Side-by-side 2026 spec comparison matrix
│       ├── tradeEasy.js         # 3-step trade-in wizard directly linked to line financing
│       ├── coverageChecker.js   # 5G Home coverage simulator & household bandwidth quiz
│       ├── storeLocator.js      # Store finder with live stock, wait times & virtual fast-pass
│       ├── appointmentModal.js  # VIP in-store booking flow with calendar sync & barcode pass
│       ├── businessHub.js       # Verizon Business custom fleet & connectivity builder
│       ├── recommender.js       # 15-second guided bundle questionnaire
│       ├── billDrawer.js        # Universal slide-out transparent bill breakdown & store voucher
│       └── app.js               # Main coordinator, navigation & UI event handling
```

---

## Core System Capabilities

### 1. Reactive Universal Bill & Cart Engine
- Tracks each line independently: selected plan tier, assigned device, trade-in credit, and active perks.
- Real-time "First Month Bill" vs "Ongoing Monthly Bill" breakdown with Autopay discounts (-$10/line) and amortized 36-month promotional device credits.
- Universal slide-out drawer accessible from any section of the site with an in-store instant checkout barcode.

### 2. Interactive Multi-Line Plan Customizer
- 1 to 5+ line dynamic volume pricing for **Unlimited Welcome**, **Unlimited Plus**, and **Unlimited Ultimate**.
- Line-by-line plan mixing (e.g. Line 1 on Ultimate, Line 2 on Plus, Line 3 on Welcome).
- Add-on perks selector ($10/mo savings model: Disney Bundle, Apple One, Netflix & Max, 100GB Hotspot, YouTube Premium, Walmart+, Cloud Storage).
- Special segment discount options (Military, First Responders, Nurses, Teachers, Students).

### 3. 2026 Flagship Device Catalog & Spec Comparison Matrix
- **Apple**: iPhone 17 Pro Max, iPhone 17 Pro, iPhone 17, iPhone Air, Apple Watch Ultra 3, iPad Pro OLED M4.
- **Samsung**: Galaxy S26 Ultra (Galaxy AI 3.0, Titanium), Galaxy S26+, Galaxy S26, Galaxy Z Fold7, Galaxy Z Flip7, Galaxy Watch8.
- **Google**: Pixel 11 Pro XL, Pixel 11 Pro Fold, Pixel 11, Pixel Watch 4.
- Live filtering by Brand, 5G Ultra Wideband, Storage (256GB - 1TB), and Promo eligibility ($0 with trade-in).
- Side-by-side comparison modal comparing cameras, displays, processors, batteries, AI tools, and monthly payments.

### 4. TradeEasy Instant Valuation Engine
- 3-step wizard: Brand $\to$ Model $\to$ Condition (Flawless, Good, Cracked Screen, Damaged).
- Applies up to **$1,100 trade credit** directly into the active line's device financing.
- Seamless "Apply to My Plan" action.

### 5. Omni-Channel Store Hub, Live Inventory & Virtual Fast-Pass
- Search by City, State, or Zip Code.
- Shows live inventory for popular devices (e.g. "3 in stock at Knoxville West").
- "Join Virtual Queue" fast-pass to eliminate waiting in store.
- VIP In-Store Appointment Scheduler with service selection (Free In-Person Data Migration & Setup, Business Review, Device Upgrade).

### 6. 5G Home Internet & Lifestyle Bandwidth Matcher
- Zip code / Address lookup with animated signal check.
- Interactive Household Bandwidth Quiz (devices, 4K streams, remote workers) $\to$ matches 5G Home (300 Mbps) vs 5G Home Plus (1 Gbps Wi-Fi 7) with $25/mo mobile bundle discount.

### 7. Verizon Business "My Biz Plan" Fleet Configurator
- Self-serve 5 to 50+ line business builder with pooled vs unlimited options, One Talk VoIP lines, Verizon Connect fleet telematics, and instant proposal summary.

### 8. 15-Second Guided Smart Recommender
- Quick 3-question survey that automatically configures the best-value device + plan + perk bundle in 1 click.

---

## Verification Plan

### Automated Verification
1. `npm install` and Vite build validation to confirm clean compilation and zero runtime errors.
2. Form input validation (validating zip codes, line counts, phone selections, and date slots).

### Interactive Manual Verification
1. **Plan & Bill Engine**: Adjust lines 1 $\to$ 4, mix plan tiers across lines, add perks $\to$ verify real-time price update in universal drawer.
2. **Device Catalog & Comparison**: Select 2 devices (e.g. iPhone 17 Pro Max vs Galaxy S26 Ultra) $\to$ open comparison matrix $\to$ verify technical specs.
3. **TradeEasy**: Value an iPhone 15 Pro in Good condition $\to$ verify $1,100 credit applied to financing.
4. **Store Locator & Appointment**: Search zip `37922` $\to$ check live stock $\to$ book VIP appointment $\to$ verify confirmation pass and barcode.
5. **5G Coverage**: Run bandwidth quiz $\to$ verify recommended speed tier and bundle discount.
6. **Responsive Layout**: Test on mobile (375px), tablet (768px), and desktop (1440px).
