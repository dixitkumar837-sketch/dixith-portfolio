# Changelog

All notable repository changes are recorded below, distinguishing **committed Git history** from **current uncommitted working-tree changes**.

---

## [Unreleased — Working Tree on `main` above `3397f01`]

### Added
- **Documentation Package (`12` docs + `2` reports + `4` PDFs):**
  - Updated `README.md` with accurate overview, documentation index, npm scripts, and ecosystem boundaries.
  - Created `docs/PROJECT_DOCUMENTATION.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/FEATURES.md`, `docs/AI_SEARCH_LAB.md`, `docs/ASK_DIXITH.md`, `docs/DEVELOPMENT.md`, `docs/TESTING.md`, `docs/DEPLOYMENT.md`, `docs/ROADMAP.md`, and `docs/CHANGELOG.md`.
  - Created `reports/documentation-accuracy-report.md` auditing repository alignment and discrepancies against earlier overview docs.
  - Packaged executive PDFs under `docs/pdf/` (`DIXITH-Master-Project-Documentation.pdf`, `DIXITH-Technical-Architecture.pdf`, `DIXITH-Integrations-Register.pdf`, `DIXITH-Development-Roadmap.pdf`).
- **Phase A Regression Suite (`tests/regression/answer-generation.test.ts`):**
  - Added `32` tests across Groups A–E (`6` suites) validating Ask DIXITH pipeline grounding, claim-support segmentation, provider error/timeout/malformed-output handling, and B.8 `isIndexable` publication boundaries using `MockGroundedProvider`.
- **QA & Visual Reports:**
  - `reports/search-universe-visual-fix-report.md`
  - `reports/phase-b-portfolio-quality-report.md`

### Changed — Phase B Portfolio Quality, UX, SEO & Launch Readiness
Detailed in `reports/phase-b-portfolio-quality-report.md` across `21` modified tracked files:
- **Navigation & Tablet Responsiveness (`components/navigation/Navbar.tsx`):**
  - Switched horizontal desktop navigation from `md:` (`768px`) to `lg:` (`1024px`) so tablet viewports (`768px–1023px`) use the collapsible drawer cleanly (`headerHeight: 80px`, zero `"Connect →"` right-edge clipping or wrapped controls).
  - Added active route tracking via `usePathname()` + `aria-current="page"`, `aria-controls="mobile-navigation-drawer"`, and `Escape` key closing with focus return.
- **Anchor Scroll Ergonomics:**
  - Added `scroll-mt-[84px] md:scroll-mt-[96px]` to anchored homepage sections (`#research`, `#search-lab`, `#search-universe`, `#experience`, `#insights`, `#about`, `#connect`) so fixed header bars do not obscure anchor headings.
- **Design System Token Cleanup & Visual Restraint:**
  - Replaced undefined CSS classes (`bg-brand-surface-raised`, `hover:bg-brand-surface-raised`, `bg-brand-border-highlight`, `shadow-xs`) with valid `tailwind.config.ts` tokens across `AboutSection.tsx`, `CaseStudiesSection.tsx`, `app/about/page.tsx`, `app/professional-experience/page.tsx`, and `app/search/page.tsx`.
  - Kept restrained status indicators (`animate-pulse`) rather than distracting `animate-ping` animations.
- **WCAG 2.2 AA Contrast & Focus Rings:**
  - Upgraded `10px–13px` labels and links from `text-brand-accent` (`#2563EB`, `3.57:1` on `brand-surface`) to `text-brand-accent-text` (`#3B82F6`, `~5.01:1`).
  - Added explicit `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent` focus rings to interactive links.
- **Technical SEO & Structured Data (`app/layout.tsx`, `lib/schema.ts`, `app/llms.txt/route.ts`, `app/search/page.tsx`, `app/professional-experience/[slug]/page.tsx`):**
  - Eliminated duplicate `"| DIXITH | DIXITH"` `<title>` tags.
  - Added canonical portrait `image` URL to `generatePersonSchema()` (`lib/schema.ts`) and root OpenGraph / Twitter image metadata (`app/layout.tsx`).
  - Aligned `app/llms.txt/route.ts` with canonical routes (`/about`, `/ask-dixith`, `/research`, `/ai-search-lab`, `/#search-universe`).
- **ESLint Release-Readiness Resolution (`.eslintrc.json`, `package.json`, `app/search/page.tsx`):**
  - Added `eslint@^8.57.1` and `eslint-config-next@^14.2.35` to `devDependencies` with `.eslintrc.json` extending `next/core-web-vitals` and `next/typescript` (legacy `@typescript-eslint/no-explicit-any`, `@typescript-eslint/no-unused-vars`, and `prefer-const` configured as `warn`).
  - Replaced three unescaped JSX quote pairs in `app/search/page.tsx` with `&quot;`; `npm run lint` passes cleanly (`exit code 0`, `0` errors).
- **Personal Portrait Integration & Preload Polish (`HeroSection.tsx`, `app/about/page.tsx`, `public/images/dixith-kumar-portrait.jpg`):**
  - Integrated static-imported `768×1024` portrait (`aspect-[3/4]`, `object-[50%_15%]`, `placeholder="blur"`, `quality={90}`) while eliminating unused Next.js `<link rel="preload" as="image">` width mismatch warnings (`preloadLinks: 0`).
- **AI Search Universe SVG Fix (`components/hero/AISearchUniverseGraph.tsx`):**
  - Fixed stretched circular nodes and typography distortion via `viewBox="0 0 1000 420"` and `preserveAspectRatio="xMidYMid meet"`.
  - Fixed disappearing active edges on horizontal/vertical lines via `gradientUnits="userSpaceOnUse"` on `#edgeActiveGrad`.

---

## Committed History (`main`)

### `3397f01` — Pipeline `RETRIEVAL_ERROR` Boundary & Hybrid Vector Fallback
- Enforced `answerStatus: "RETRIEVAL_ERROR"` boundary in `lib/ask-dixith/pipeline.ts` so LLM synthesis is skipped if retrieval fails.
- Hardened hybrid vector fallback behavior covered by `tests/regression/retrieval-fallback.test.ts` (`36` tests across `12` scenarios + subtests).

### `21f74e5` — Ask DIXITH & Research Platform Integration
- Integrated Ask DIXITH server action (`app/ask-dixith/actions.ts`), pipeline (`lib/ask-dixith/`), claim support scoring (`lib/ask-dixith/claims.ts`), and research publication gate (`lib/research/publication-gate.ts`).

### `90d6089` — Controlled Hybrid Search
- Integrated weighted lexical search (`lib/search.ts`), taxonomy aliases (`DIXITH_TAXONOMY_ALIASES`), and local `Xenova/all-MiniLM-L6-v2` semantic indexing (`lib/semantic/config.ts`, `lib/search/hybrid.ts`, `scripts/index-semantic.ts`).
