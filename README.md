# Vipin Eagle Calculator

> **High-accessibility, offline-first Progressive Web App (PWA) for dynamic room area calculations and dual metric/imperial measurement conversions.** Built for ViPin Carpets & Eagle Carpets.

![Vipin Eagle Calculator Icon](icon.svg)

---

## 🌟 Key Features

1. **Large, Senior-Friendly Touch Interface:**
   - Designed for readability with oversized inputs, high contrast color palette (Dark Navy `#0A1128` and Dark Yellow/Gold `#D97706`).
   - Integrated full-screen calculator keypad modal so users can tap and compute arithmetic without squinting or struggling with tiny keyboard keys.

2. **Dual-Column Result Layout:**
   - **Left Column:** Live calculated area displayed in both **Square Meters** and **Square Feet**.
   - **Right Column:** Instant conversion cards showing equivalent measurements in Millimeters, Centimeters, Meters, Inches, Feet & Inches, and Yards/Feet/Inches.

3. **Fractionless Imperial Rounding:**
   - Automatically rounds up imperial inches to the nearest whole number (no fractional numbers or awkward fractions like 1/16 or 1/32).

4. **Dedicated Feet & Inches (`ft & in`) Mode:**
   - Select `ft & in` from the unit dropdown to unlock side-by-side inputs for feet and inches, eliminating mental decimal conversions.

5. **Fixed Running Total Area Overlay:**
   - A single-row status bar fixed at the bottom of the screen continuously aggregates the square meter and square foot totals across all active rows.

6. **Tactile Haptic Feedback & Smooth Row Animations:**
   - Tapping "Add New Row" provides physical haptic vibration (on supported mobile devices), triggers a visual pulse animation on the newly added row, and automatically scrolls it into view.

7. **100% Offline Capability (PWA):**
   - Service Worker cache-first strategy. Installable to the home screen on iPhone, iPad, Android, and Windows desktop.

---

## 📐 Supported Units & Conversions

- **Metric:** Millimeters (`mm`), Centimeters (`cm`), Meters (`m`)
- **Imperial:** Inches (`in`), Feet (`ft`), Yards (`yd`), Combined Feet & Inches (`ft & in`)

### Conversion Standards
$$\begin{aligned}
1\text{ in} &= 25.4\text{ mm} \\
1\text{ ft} &= 304.8\text{ mm} = 12\text{ in} \\
1\text{ yd} &= 914.4\text{ mm} = 36\text{ in} = 3\text{ ft} \\
1\text{ sq m} &\approx 10.7639\text{ sq ft}
\end{aligned}$$

---

## 🚀 Quick Start & Local Testing

### Option 1: Direct Browser Launch
Simply double-click `index.html` to open and run the calculator in any web browser.

### Option 2: Local HTTP Server (For PWA Installation Testing)
To test PWA installation on Windows:
1. Right-click `server.ps1` and select **Run with PowerShell**.
2. Open your browser and navigate to `http://localhost:8080`.
3. Click the **Install App** button in the browser address bar.

---

## 📱 Mobile Installation (iOS & Android)

1. Host the project via GitHub Pages or Netlify.
2. Visit the URL on your smartphone:
   - **iOS (Safari):** Tap the **Share** button $\rightarrow$ Select **Add to Home Screen**.
   - **Android (Chrome):** Tap the **Menu (⋮)** $\rightarrow$ Select **Install app** or **Add to Home screen**.
3. Launch directly from your home screen — works completely offline without network connectivity.

---

## 📁 Project Structure

```text
├── index.html           # Main UI entry point and modal structure
├── styles.css           # Senior-accessible responsive styling & animations
├── app.js               # Reactive state, conversions, haptics & keypad logic
├── manifest.json        # Web App Manifest for PWA installation
├── sw.js                # Service Worker for offline asset caching
├── icon.svg             # Scalable vector dark blue & dark yellow app logo
├── icon-192.png         # 192x192 PNG app icon
├── icon-512.png         # 512x512 PNG app icon
├── generate-icons.html  # Helper utility to render SVG to PNGs
├── server.ps1           # Zero-dependency PowerShell HTTP test server
├── git-setup.bat        # 1-click batch script to initialize and push to GitHub
└── README.md            # Documentation and specifications
```

---

## 📦 GitHub Repository Setup

To push this repository to GitHub under `yogibabria/vipin-eagle-calculator`:

```bash
git init
git branch -M main
git add .
git commit -m "feat: Vipin Eagle Calculator PWA v1.0.0"
git remote add origin https://github.com/yogibabria/vipin-eagle-calculator.git
git push -u origin main
```
*Or simply double-click `git-setup.bat`!*
