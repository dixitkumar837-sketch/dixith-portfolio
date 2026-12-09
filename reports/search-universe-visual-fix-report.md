# AI Search Universe Graph Visual Fix Report

**Project:** DIXITH Personal Portfolio<br>
**Target File:** `components/hero/AISearchUniverseGraph.tsx`<br>
**Date:** 2026-12-02<br>
**Status:** Verified (Desktop `1440 × 900`, Mobile `390 × 844`, `npm run typecheck`)

---

## 1. Defects Resolved

### Issue 1: SVG Aspect-Ratio Distortion
- **Root Cause:** `AISearchUniverseGraph.tsx` previously defined `viewBox="0 0 100 100"` with `preserveAspectRatio="none"` inside `aspect-[16/10] max-h-[460px]`. When rendered inside the full-width 12-column `#search-universe` container (~`1158 × 460px`, ~`2.52:1`), the square coordinate space was stretched horizontally, turning circular `<circle>` nodes into ovals (`81.06 × 32.20px`) and stretching SVG text labels.
- **Fix Applied (`components/hero/AISearchUniverseGraph.tsx`):**
  - Updated container sizing to `aspect-[1000/420] max-h-[480px]`.
  - Replaced `viewBox="0 0 100 100" preserveAspectRatio="none"` with `viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid meet"`.
  - Scaled all 12 node coordinates (`user`, `intent`, `entities`, `authority`, `content`, the 6 search systems, and `answers`), outer/inner `<circle>` radii, `<text>` label offsets/font sizes, stroke widths, dasharray (`4 4`), node aura blur (`stdDeviation="3"`), and pointer parallax displacement (`(mousePos.x - 50) * 0.16 * (node.tier - 3)`, `(mousePos.y - 50) * 0.08 * (node.tier - 3)`) into the `1000 × 420` coordinate space while preserving all graph relationships and stage hierarchy.

### Issue 2: Disappearing Highlighted Axis-Aligned Edges
- **Root Cause:** `#edgeActiveGrad` (`<linearGradient id="edgeActiveGrad">`) used the default `gradientUnits="objectBoundingBox"`. For strictly horizontal (`y1 === y2`) and strictly vertical (`x1 === x2`) SVG `<line>` elements, the bounding box has zero height or zero width, causing the gradient stroke to render invisibly when highlighted.
- **Fix Applied (`components/hero/AISearchUniverseGraph.tsx`):**
  - Updated `<linearGradient id="edgeActiveGrad">` to `gradientUnits="userSpaceOnUse"` with `x1="0" y1="0" x2="1000" y2="0"`, matching the SVG `viewBox` width so horizontal, vertical, and diagonal edges all evaluate valid non-degenerate gradient coordinates when active.

---

## 2. Verification Results

### A. Desktop Viewport (`1440 × 900`, `http://localhost:3000/`)
- **SVG Geometry:**
  - `viewBox`: `0 0 1000 420`, `preserveAspectRatio`: `xMidYMid meet`
  - `svgRect`: `1158 × 480px`
  - All 24 `<circle>` elements measured `ratio: 1.0000` (`maxAspectDeviation: 0`), e.g. `36.57 × 36.57px`, `13.71 × 13.71px`, `29.71 × 29.71px`, `11.43 × 11.43px`.
  - Typography renders with natural monospace proportions and clear spacing across all 5 pipeline stages.
- **Hover Interaction & Edge Orientations (tested on `AUTHORITY` node):**
  - Active edge count: `5` (`stroke="url(#edgeActiveGrad)"`, `stroke-width="2.4"`).
  - Verified visible highlighting on:
    - **Horizontal edge:** `USER INTENT` → `AUTHORITY` (`250,210` → `430,210`)
    - **Vertical edges:** `ENTITIES` → `AUTHORITY` (`430,100` → `430,210`) and `AUTHORITY` → `CONTENT` (`430,210` → `430,320`)
    - **Diagonal edges:** `AUTHORITY` → `Perplexity` (`430,210` → `700,178`) and `AUTHORITY` → `Claude` (`430,210` → `700,242`)
  - **Footer readout:** Updated to `AUTHORITY — Citation Trust Signal`.
- **Keyboard Focus Interaction (tested via `.focus()` on `USER INTENT` `<g role="button" tabIndex={0}>`):**
  - Active edge count: `4` (horizontal edges `90,210 → 250,210` and `250,210 → 430,210`; diagonal edges `250,210 → 430,100` and `250,210 → 430,320`).
  - **Footer readout:** Updated to `USER INTENT — Semantic Vector`.
- **Overflow & Console:** `scrollWidth: 1440 === innerWidth: 1440` (`overflowX: false`); `0` console errors.

### B. Mobile Viewport (`390 × 844`, `http://localhost:3000/`)
- **Layout:** Mobile 5-stage vertical flow (`block sm:hidden`) renders cleanly inside `#search-universe` (`STAGE 01` through `STAGE 04` + `6 Validated` systems grid + `STAGE 05`).
- **Overflow & Console:** `scrollWidth: 390 === innerWidth: 390` (`overflowX: false`); `0` console errors.

### C. Technical Checks
- `npm run typecheck` (`tsc --noEmit`): Passed (exit code `0`).

---

## 3. Scope & Restrictions Preserved
- Only `components/hero/AISearchUniverseGraph.tsx` was modified and `reports/search-universe-visual-fix-report.md` created.
- Portfolio content, portrait images, homepage structure, AI Search Lab, Search Intelligence Platform, regression tests, and `evidence/` were untouched.
- No commits, pushes, or merges were performed.
