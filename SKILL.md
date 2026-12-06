---
name: vipin-eagle-calculator
description: >-
  Complete operations manual, architectural guide, measurement formulas, PWA lifecycle, and deployment runbook
  for the Vipin Eagle Calculator offline area converter platform (ViPin Carpets & Eagle Carpets).
  Use whenever developing features, modifying unit conversion rules, updating the senior accessibility keypad,
  refining the two-tier results layout (Area horizontal, dual Conversions), touch swipe carousel, or deploying to GitHub Pages/Netlify.
---

# Vipin Eagle Calculator Operations & Architectural Manual

This skill provides the comprehensive operations guide, technical architecture, mathematical standards, and deployment procedures for the **Vipin Eagle Calculator** platform:
* **Target GitHub Repository:** `https://github.com/yogibabria/vipin-eagle-calculator`
* **Live GitHub Pages URL:** `https://yogibabria.github.io/vipin-eagle-calculator/`
* **Brand Entities:** ViPin Carpets & Eagle Carpets Sdn. Bhd.
* **Platform Scope:** High-accessibility, zero-dependency, offline-first Progressive Web App (PWA) with a single-screen fit, horizontal touch swipe carousel, two-tier results layout, and fixed top running total overlay.

---

## 1. System Architecture & Tech Stack

Vipin Eagle Calculator is built with a zero-runtime dependency design, ensuring perpetual offline reliability without build-step fragility, node package rot, or network requirements.

### Core Stack
* **Runtime:** Pure HTML5, Modern ECMAScript (Vanilla JS), CSS3 Variables & Flexbox/Grid.
* **Architecture Pattern:** Single-Screen Fit with Horizontal Snap Carousel (`scroll-snap-type: x mandatory`).
* **Offline Storage & Caching:** Service Worker API (`Cache-First` strategy with explicit versioning `vipin-eagle-v4`).
* **PWA Engine:** Web App Manifest (`manifest.json`) running in `standalone` display mode.
* **Iconography:** Scalable Vector Graphics (`icon.svg`) with 192x192 and 512x512 raster fallbacks.
* **Color Palette (Brand Standard):**
  * **Dark Blue Primary:** `#0A1128`, `#101F42`, `#1E3A8A`
  * **Dark Yellow / Gold Accent:** `#D97706`, `#B45309`, `#F59E0B`
  * **Surface / Cards:** `#FFFFFF` with `#F8FAFC` backgrounds and `#E2E8F0` borders.

---

## 2. UI/UX Layout & Two-Tier Results ("Two Rows")

### 1-Page / Single-Screen Fit
* All elements for a row card (Header, Inputs, Results, and Add Row action) fit within a single screen view (~500px height), eliminating long vertical scrolling on mobile.
* Font sizes are dynamically maximized to preserve strong senior readability while strictly fitting into the viewport frame.

### Results Section Architecture ("Two Rows")
* **Tier 1 (Row Area):** A full-width horizontal card displaying:
  * **Square Meters** on the left (`0.000 sq m`)
  * **Square Feet** on the right (`0.000 sq ft`)
  Both side-by-side in a 2-column horizontal grid.
* **Tier 2 (Conversions):** Two columns side-by-side:
  * **Width (X) Conversions** on the left
  * **Length (X) Conversions** on the right
  Each card features high-density, legible metric readouts (mm, cm, m, in, ft & in, yd/ft/in).

### Horizontal Touch Swipe Carousel
* Users can swipe their finger left-to-right or right-to-left to fluidly glide between rows.
* CSS scroll-snapping ensures exact card alignment (`scroll-snap-type: x mandatory`).
* As the user swipes, the pagination bar header (`Row X of Y`) and button states (`◀ Prev Row`, `Next Row ▶`) synchronize automatically.
* Tapping **`＋ Add New Row (Scroll Right)`**:
  1. Adds a new row slide.
  2. Smoothly scrolls the carousel horizontally to the right.
  3. Triggers tactile haptic vibration (`navigator.vibrate([45, 30, 45])`).

### Fixed Top Running Total Area Overlay
* Pinned permanently to the top of the viewport (`position: fixed; top: 0; left: 0; right: 0; z-index: 950`).
* Aggregates square meters and square feet across **ALL** active rows with valid dimensions.

### Currency Rates & Converter Feature (vs MYR)
* **Title Bar Button:** Simple currency icon button in the top right of `.app-header` opens `#currency-modal`.
* **Two-Row Rate Grid (Primary Goal):** Displays today's `USD`, `SGD`, `CNY`, `IDR`, `INR`, and `Euro` (`EUR`) rates against `MYR` in a 3×2 grid at the top. Tapping any card selects that currency.
* **Bidirectional Calculator Conversion (Secondary Goal):** Below the rate grid, tapping either the Foreign Currency input or the `MYR (RM)` input opens the shared `#calc-modal` arithmetic keypad for live conversion.
* **Background Load & Active-Only Refresh:** Loads cached rates from `localStorage` (`vipin_eagle_currency_rates_v1`), fetches fresh rates in the background on app launch (`open.er-api.com` with `currency-api` fallback), and refreshes every 30 minutes **only when `document.visibilityState === 'visible'`**.

---

## 3. Mathematical Formulas & Conversion Engine

All calculations are executed in millimeters ($mm$) as the internal canonical base unit, then converted outwards to target units.

### Canonical Unit Conversion Factors (`UNIT_CONVERSIONS`)
$$\begin{aligned}
1\text{ mm} &= 1.0\text{ mm} \\
1\text{ cm} &= 10.0\text{ mm} \\
1\text{ m} &= 1000.0\text{ mm} \\
1\text{ in} &= 25.4\text{ mm} \\
1\text{ ft} &= 304.8\text{ mm} \\
1\text{ yd} &= 914.4\text{ mm}
\end{aligned}$$

### Strict Fractionless Imperial Rounding Rule
> [!IMPORTANT]
> **No Fractions Policy:** Never display fractional representations ($1/2$, $1/4$, $1/8$, $1/16$). Imperial measurements must always round up to the nearest whole integer using `Math.ceil()`:
> * $1.2\text{ in} \rightarrow 2\text{ in}$
> * $1.0\text{ in} \rightarrow 1\text{ in}$
> * Feet & Inches: compute total inches $\rightarrow$ `Math.ceil(totalInches)` $\rightarrow$ decompose into integer feet (`Math.floor(inches / 12)`) and remainder inches.

### Dual-Field `ft & in` Input Handling
When the unit selector is set to `ft_in`:
1. The UI renders two dedicated, side-by-side inputs: **ft** and **in**.
2. Effective millimeters: $\text{mm} = ((ft \times 12) + in) \times 25.4$.

---

## 4. Deployment & Live Hosting

* **Repository:** `https://github.com/yogibabria/vipin-eagle-calculator`
* **Live GitHub Pages URL:** `https://yogibabria.github.io/vipin-eagle-calculator/`
* **Local Run:** Open `index.html` or run `server.ps1` for local PWA installation.
