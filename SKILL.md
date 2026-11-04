---
name: vipin-eagle-calculator
description: >-
  Complete operations manual, architectural guide, measurement formulas, PWA lifecycle, and deployment runbook
  for the Vipin Eagle Calculator offline area converter platform (ViPin Carpets & Eagle Carpets).
  Use whenever developing features, modifying unit conversion rules, updating the senior accessibility keypad,
  refining the 2-column result layout, tweaking haptics/animations, debugging PWA caching, or deploying to GitHub Pages/Netlify.
---

# Vipin Eagle Calculator Operations & Architectural Manual

This skill provides the comprehensive operations guide, technical architecture, mathematical standards, and deployment procedures for the **Vipin Eagle Calculator** platform:
* **Target GitHub Repository:** `https://github.com/yogibabria/vipin-eagle-calculator`
* **Brand Entities:** ViPin Carpets & Eagle Carpets Sdn. Bhd.
* **Platform Scope:** High-accessibility, zero-dependency, offline-first Progressive Web App (PWA) for field measurement and square area calculation across Windows, iOS, and Android.

---

## 1. System Architecture & Tech Stack

Vipin Eagle Calculator is built with a zero-runtime dependency design, ensuring perpetual offline reliability without build-step fragility, node package rot, or network requirements.

### Core Stack
* **Runtime:** Pure HTML5, Modern ECMAScript (Vanilla JS), CSS3 Variables & Flexbox/Grid.
* **Offline Storage & Caching:** Service Worker API (`Cache-First` strategy with explicit versioning `vipin-eagle-v2`).
* **PWA Engine:** Web App Manifest (`manifest.json`) running in `standalone` display mode.
* **Iconography:** Scalable Vector Graphics (`icon.svg`) with 192x192 and 512x512 raster fallbacks.
* **Color Palette (Brand Standard):**
  * **Dark Blue Primary:** `#0A1128`, `#101F42`, `#1E3A8A`
  * **Dark Yellow / Gold Accent:** `#D97706`, `#B45309`, `#F59E0B`
  * **Surface / Cards:** `#FFFFFF` with `#F8FAFC` backgrounds and `#E2E8F0` borders.

---

## 2. Mathematical Formulas & Conversion Engine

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
* **Running Total:** Continuously sums `totalAreaSqM` and `totalAreaSqFt` across all rows with both inputs completed. If no rows have both inputs, the bottom overlay remains cleanly hidden.

---

## 3. UI/UX & Senior Accessibility Standards

The application is tailored for older professionals and onsite contractors:

### Accessibility Guidelines
1. **Large Typographic Scale:** Base font size $\ge 18\text{px}$, inputs $\ge 1.5\text{rem}$, display screen $\ge 2.4\text{rem}$.
2. **On-Screen Keypad Modal:** Tapping any measurement input launches a high-contrast touch keypad modal with oversized buttons ($1.8\text{rem}$), avoiding small mobile system keyboards.
3. **Dynamic Row Creation & Tactile Feedback:**
   * **Haptic Vibration:** When the user taps "Add New Row", `navigator.vibrate([45, 30, 45])` triggers a physical double-pulse.
   * **Visual Animation:** The newly created card triggers `@keyframes rowAddPulse` with a golden glow and smooth scale transition.
   * **Auto-Scroll:** The viewport smoothly centers the newly added row (`scrollIntoView({ behavior: 'smooth', block: 'center' })`).

### Two-Column Output Structure
Inside every row card:
* **Left Column (`results-col-left`):** Displays the calculated **Area** (Square Meters & Square Feet). If only one dimension is entered, displays an instructive placeholder.
* **Right Column (`results-col-right`):** Displays the **Width** and **Length** conversion cards (mm, cm, m, in, ft & in, yd/ft/in).
* On narrow mobile viewports ($< 680\text{px}$), the grid gracefully stacks while preserving full legibility.

### Fixed Bottom Single-Row Total Overlay
* **Container:** `#total-area-container.total-area-overlay` pinned with `position: fixed; bottom: 0; left: 0; right: 0; z-index: 950`.
* **Single-Row Layout:** Styled with dark navy background, $3.5\text{px}$ golden top border, and compact metric badges so the total fits on a single horizontal row across all screen sizes.
* **Clearance:** `.app-container` maintains `padding-bottom: 130px` to guarantee zero visual occlusion of lower content.

---

## 4. PWA Offline & Service Worker Engine

* **Service Worker (`sw.js`):**
  * Cache key: `vipin-eagle-v2`
  * Cached assets: `./`, `index.html`, `styles.css`, `app.js`, `manifest.json`, `icon.svg`, `icon-192.png`, `icon-512.png`.
  * `skipWaiting()` and `clients.claim()` enabled for instant updates.
* **Web App Manifest (`manifest.json`):**
  * `display: standalone`
  * Theme color: `#0A1128`
  * Vector icon entry: `icon.svg` with `purpose: "any maskable"`.

---

## 5. Operations & Deployment Runbook

### Local Testing
* **Direct File:** Double-click `index.html` in Chrome, Edge, or Safari.
* **PowerShell Web Server:** Run `server.ps1` to test PWA installation on `http://localhost:8080`.

### Git & GitHub Deployment
1. Initialize repository and push to GitHub:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "feat: Vipin Eagle Calculator PWA initial release"
   git remote add origin https://github.com/yogibabria/vipin-eagle-calculator.git
   git push -u origin main
   ```
   *(Or double-click `git-setup.bat` / run `git-setup.ps1`)*.
2. In GitHub Repository Settings $\rightarrow$ **Pages** $\rightarrow$ Set branch to `main` / `root` to enable free public HTTPS hosting.
3. On Mobile Safari / Chrome, visit the hosted URL and tap **Add to Home Screen** for full offline capability.
