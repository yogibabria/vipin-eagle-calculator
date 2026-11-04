---
name: vipin-eagle-calculator
description: >-
  Complete operations manual, architectural guide, measurement formulas, PWA lifecycle, and deployment runbook
  for the Vipin Eagle Calculator offline area converter platform (ViPin Carpets & Eagle Carpets).
  Use whenever developing features, modifying unit conversion rules, updating the senior accessibility keypad,
  refining the paginated single-row page layout, tweaking haptics/animations, debugging PWA caching, or deploying to GitHub Pages/Netlify.
---

# Vipin Eagle Calculator Operations & Architectural Manual

This skill provides the comprehensive operations guide, technical architecture, mathematical standards, and deployment procedures for the **Vipin Eagle Calculator** platform:
* **Target GitHub Repository:** `https://github.com/yogibabria/vipin-eagle-calculator`
* **Brand Entities:** ViPin Carpets & Eagle Carpets Sdn. Bhd.
* **Platform Scope:** High-accessibility, zero-dependency, offline-first Progressive Web App (PWA) with paginated row presentation (1 Row = 1 Page) and fixed top running total overlay.

---

## 1. System Architecture & Tech Stack

Vipin Eagle Calculator is built with a zero-runtime dependency design, ensuring perpetual offline reliability without build-step fragility, node package rot, or network requirements.

### Core Stack
* **Runtime:** Pure HTML5, Modern ECMAScript (Vanilla JS), CSS3 Variables & Flexbox/Grid.
* **Architecture Pattern:** Paginated Single-Row View (`1 Row = 1 Page`) with instant "Page Down" on row addition.
* **Offline Storage & Caching:** Service Worker API (`Cache-First` strategy with explicit versioning `vipin-eagle-v3`).
* **PWA Engine:** Web App Manifest (`manifest.json`) running in `standalone` display mode.
* **Iconography:** Scalable Vector Graphics (`icon.svg`) with 192x192 and 512x512 raster fallbacks.
* **Color Palette (Brand Standard):**
  * **Dark Blue Primary:** `#0A1128`, `#101F42`, `#1E3A8A`
  * **Dark Yellow / Gold Accent:** `#D97706`, `#B45309`, `#F59E0B`
  * **Surface / Cards:** `#FFFFFF` with `#F8FAFC` backgrounds and `#E2E8F0` borders.

---

## 2. Paginated Row Experience & Top Overlay

### Paginated Workflow (1 Row = 1 Page)
* Each measurement entry row occupies its own dedicated view/page, preventing cognitive overload and visual clutter for senior users.
* **Pagination Bar:** Positioned at the top of the active row page with `◀ Prev Row`, `Row X of Y`, and `Next Row ▶` navigation controls.
* **"Add New Row (Page Down)" Action:** Positioned prominently at the bottom of the current row page. When tapped:
  1. A new row is instantiated in the `rows` dataset.
  2. `currentPageIndex` is set to `rows.length - 1` (immediately pages down / forward).
  3. Tactile haptic vibration is triggered (`navigator.vibrate([45, 30, 45])`).
  4. Smooth page-entry animation (`@keyframes pageSlideUp`) brings the fresh row into focus.
  5. The viewport automatically scrolls to the top of the new page.

### Fixed Top Running Total Area Overlay
* **Positioning:** Pinned permanently to the top of the viewport (`position: fixed; top: 0; left: 0; right: 0; z-index: 950`).
* **Global Aggregation:** Continuously sums the square meters and square feet across **ALL** active rows, regardless of which page the user is currently viewing.
* **Status Badge:** Displays the count of completed rows (e.g., `2 of 3 Rows`) alongside the total metrics on a single horizontal bar.
* **Clearance:** When the top overlay is visible, `.app-container` applies `padding-top: 68px` to guarantee zero visual occlusion of the header or active row page.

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
> **No Fractions Policy:** Never display fractional representations (such as $1/2$, $1/4$, $1/8$, $1/16$). Imperial measurements must always round up to the nearest whole integer using `Math.ceil()`:
> * $1.2\text{ in} \rightarrow 2\text{ in}$
> * $1.0\text{ in} \rightarrow 1\text{ in}$
> * Feet & Inches: compute total inches $\rightarrow$ `Math.ceil(totalInches)` $\rightarrow$ decompose into integer feet (`Math.floor(inches / 12)`) and remainder inches.

### Dual-Field `ft & in` Input Handling
When the unit selector is set to `ft_in`:
1. The UI renders two dedicated, side-by-side inputs: **ft** and **in**.
2. Effective millimeters: $\text{mm} = ((ft \times 12) + in) \times 25.4$.
3. Eliminates mental decimal conversions for onsite contractors and senior measurers.

### Area & Total Area Computation
* **Row Area:** Computed only when both **Width** and **Length** inputs have valid values:
  $$\text{Area (sq m)} = \frac{\text{Width}_{mm} \times \text{Length}_{mm}}{1,000,000}$$
  $$\text{Area (sq ft)} = \text{Area (sq m)} \times 10.7639$$
* **Running Total:** Continuously sums `totalAreaSqM` and `totalAreaSqFt` across all rows with both inputs completed.

---

## 4. UI/UX & Senior Accessibility Standards

The application is tailored for older professionals and onsite contractors:

### Accessibility Guidelines
1. **Large Typographic Scale:** Base font size $\ge 18\text{px}$, inputs $\ge 1.5\text{rem}$, display screen $\ge 2.4\text{rem}$.
2. **On-Screen Keypad Modal:** Tapping any measurement input launches a high-contrast touch keypad modal with oversized buttons ($1.8\text{rem}$), avoiding small mobile system keyboards.
3. **Two-Column Output Structure:**
   * **Left Column (`results-col-left`):** Displays the calculated **Area** (Square Meters & Square Feet).
   * **Right Column (`results-col-right`):** Displays the **Width** and **Length** conversion cards (mm, cm, m, in, ft & in, yd/ft/in).
   * On narrow mobile viewports ($< 680\text{px}$), the grid gracefully stacks while preserving full legibility.

---

## 5. Operations & Deployment Runbook

### Local Testing
* **Direct File:** Double-click `index.html` in Chrome, Edge, or Safari.
* **PowerShell Web Server:** Run `server.ps1` to test PWA installation on `http://localhost:8080`.

### Git & GitHub Deployment
1. Run [`git-setup.bat`](file:///D:/Downloads/Area%20Converter%20Calculator/git-setup.bat) or run:
   ```bash
   git add -A
   git commit -m "feat: paginated row pages with fixed top running total overlay"
   git push -u origin main
   ```
2. Enable GitHub Pages in repository settings for live HTTPS installation on iOS and Android.
