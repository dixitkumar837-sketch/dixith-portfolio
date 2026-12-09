# DIXITH — Project Documentation

**Project Name:** DIXITH (`dixith-platform` v`0.1.0`)<br>
**Owner:** Dixith Kumar (`AI Search Strategist`)<br>
**Tagline:** `Search Forward`<br>
**Operating Philosophy:** `Research first. Build second. Measure always.`<br>
**Design Direction:** Apple + Research Lab + Executive Briefing (Electric Blue `#2563EB` / `#3B82F6` primary accent on `#050816` deep slate-navy canvas)

---

## 1. Mission & Positioning

DIXITH is Dixith Kumar's personal brand, research archive, and technology showcase focused on how people, businesses, and information are discovered across traditional and generative search systems.

Rather than functioning as a generic resume site, the platform brings together:

- **Digital & Search Strategy Showcase:** Enterprise SEO, Technical SEO, International SEO, healthcare and e-commerce discovery architectures, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO).
- **Research Archive (`/research`):** Structured research specifications (`EXP-012`, `EXP-013`, `EXP-014`, currently marked `IN_REVIEW`).
- **AI Search Lab (`/ai-search-lab`):** Controlled experimentation initiative (`EXP-001`, marked `ACTIVE`) evaluating six AI search/answer platforms.
- **Interactive Discovery Layers (`/search`, `/ask-dixith`):** Deterministic lexical + optional hybrid semantic search and a publication-gated question-answering console.

---

## 2. Ecosystem Separation & Governance

Three initiatives exist in the DIXITH vision and are kept strictly separate in code, copy, and data models:

| Initiative | Role | Public Status in Repository |
|---|---|---|
| **DIXITH Portfolio** | Personal brand, published professional experience, interactive search & Ask DIXITH interfaces | Implemented and live across public App Router routes |
| **AI Search Lab** | Independent search experimentation initiative within the portfolio | Implemented (`/ai-search-lab`, `/#search-lab`, `EXP-001` `ACTIVE`) |
| **Search Intelligence Platform** | Separate commercial product concept | **Not implemented** in this codebase; must not be merged into Ask DIXITH or portfolio UX |

### Core Data Governance Rules

- **Strict Publication Boundary:** `isIndexable(status)` in `data/types.ts` returns `true` **only** when `status === "PUBLISHED"`. Currently, `PE-001`, `PE-002`, and `PE-003` (`data/professional-experience.ts`) carry `status: "PUBLISHED"`; research studies (`EXP-012`, `EXP-013`, `EXP-014`), active lab experiment (`EXP-001`), articles (`INS-001`–`INS-003`), and guides (`GUI-001`–`GUI-002`) carry `IN_REVIEW`, `ACTIVE`, or `DRAFT`.
- **No Fabricated Claims:** The repository intentionally omits client names, proprietary revenue metrics, certifications, awards, and unverified academic/education records (`app/about/page.tsx` includes no education section because none is recorded in canonical data).
- **Evidence Protection:** Raw capture artifacts and protected evidence under `evidence/` remain local/untracked and are never exposed to search indexes, Ask DIXITH retrieval, or client bundles.

---

## 3. Canonical Site Configuration (`lib/site-config.ts`)

`SITE_CONFIG` serves as the central source of truth for canonical metadata, JSON-LD identity, and outbound links:

- **Brand Name:** `DIXITH` (`Dixith Kumar` — `AI Search Strategist`)
- **Base URL:** `process.env.NEXT_PUBLIC_SITE_URL || "https://dixith.ai"`
- **Core Principles (`6`):**
  1. Evidence over opinions
  2. Research over assumptions
  3. Results over noise
  4. Long-term visibility over short-term ranking tactics
  5. Clear thinking over marketing hype
  6. Human expertise combined with emerging search technology
- **Outbound Social Channels:** LinkedIn, GitHub, WhatsApp (configured in `SITE_CONFIG.socials` and consumed via `BRAND_CONFIG` in `data/navigation.ts`).

---

## 4. Public Routes Summary

| Route | Type | Indexability | Purpose |
|---|---|---|---|
| `/` | Static (`○`) | `index` | 10-section homepage (Hero with portrait, Philosophy, Areas of Practice, Search Universe Graph, Featured Research, AI Search Lab, Professional Experience, Latest Insights, About Brief, Connect) |
| `/about` | Static (`○`) | `index` | Detailed executive profile, operating principles, practice areas, independent builds, portrait, and direct inquiry channels |
| `/research` | Static (`○`) | `index` | Research Archive overview displaying protocol registry (`EXP-012`, `EXP-013`, `EXP-014`) with status badges |
| `/research/[slug]` | SSG (`●`) | `noindex` while `IN_REVIEW` | Detailed research methodology, hypotheses, variables, sources, and limitations |
| `/ai-search-lab` | Static (`○`) | `index` | AI Search Lab environment overview distinguishing completed research from active experiments |
| `/ai-search-lab/[slug]` | SSG (`●`) | `noindex` while `ACTIVE` | Experiment protocol view with `SystemMatrix` for the 6 benchmark systems |
| `/articles` | Static (`○`) | `index` | Editorial articles archive (displays graceful in-review notice when 0 articles are `PUBLISHED`) |
| `/articles/[slug]` | SSG (`●`) | `noindex` while `DRAFT` | Individual editorial article template |
| `/guides` | Static (`○`) | `index` | Implementation guides archive (displays graceful in-review notice when 0 guides are `PUBLISHED`) |
| `/guides/[slug]` | SSG (`●`) | `noindex` while `DRAFT` | Step-by-step technical implementation guide template |
| `/professional-experience` | Static (`○`) | `index` | Index of field search architectures (`PE-001`, `PE-002`, `PE-003`) |
| `/professional-experience/[slug]` | SSG (`●`) | `index` (`PUBLISHED`) | Full architecture breakdown, responsibilities, technical focus, and source/research links |
| `/search` | Dynamic (`ƒ`) | `noindex, follow` | Deterministic keyword & opt-in hybrid retrieval UI across `PUBLISHED` knowledge |
| `/ask-dixith` | Dynamic (`ƒ`) | `index, follow` | Grounded Q&A console wired via Server Action (`app/ask-dixith/actions.ts`) |
| `/llms.txt` | Static (`○`) | `text/plain` | Machine-readable portfolio & anchor guide for AI agents/crawlers |
| `/robots.txt` | Static (`○`) | `text/plain` | Crawler rules (`Googlebot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot`, `Bingbot`, `*`) |
| `/sitemap.xml` | Static (`○`) | `application/xml` | Static routes + strictly `PUBLISHED` dynamic `[slug]` entries |
| `/case-studies/*` | 308 Redirect | Permanent | Redirects legacy case-study URLs to `/professional-experience/*` via `next.config.mjs` |

---

## 5. Phase B Quality, UX, SEO & Launch Readiness (`reports/phase-b-portfolio-quality-report.md`)

Phase B elevated the DIXITH portfolio to launch-ready visual, structural, accessibility, and SEO quality across `21` tracked files while strictly preserving Ask DIXITH server logic, canonical research data, regression tests, and `evidence/`.

### Key Phase B Improvements & Outcomes
- **Responsive Layout & Tablet Navigation:** Updated `Navbar.tsx` desktop navigation breakpoint from `md:` (`768px`) to `lg:` (`1024px`) eliminating `"Connect →"` right-edge clipping and link wrapping on tablets (`768×1024`, `headerHeight: 80px`), and added `scroll-mt-[84px] md:scroll-mt-[96px]` anchor offsets across homepage sections.
- **Image Preload & Portrait Optimization:** Removed unnecessary Next.js `<link rel="preload" as="image">` emission from `HeroSection.tsx` (`preloadLinks: 0`), preventing `Expected preload width: 640 / Rendered: 400` warnings while preserving `placeholder="blur"` and `quality={90}` for `public/images/dixith-kumar-portrait.jpg`.
- **AI Search Universe SVG Fidelity:** Re-verified `components/hero/AISearchUniverseGraph.tsx` (`viewBox="0 0 1000 420"`, `preserveAspectRatio="xMidYMid meet"`, `#edgeActiveGrad` with `gradientUnits="userSpaceOnUse"`, `24` circular `<circle>` elements with `maxRatioDeviation: 0`).
- **Design System & WCAG 2.2 AA Accessibility:** Removed undefined Tailwind classes (`bg-brand-surface-raised`, `bg-brand-border-highlight`, `shadow-xs`), upgraded small-text accent labels/links to `text-brand-accent-text` (`#3B82F6`, `~5.01:1`), enforced explicit `focus-visible` outlines, and added `aria-current="page"` and `Escape`-key drawer closing.
- **Technical SEO & Structured Data:** Eliminated duplicate `"| DIXITH | DIXITH"` titles, added portrait `image` to `generatePersonSchema()` (`lib/schema.ts`) and OpenGraph/Twitter tags (`app/layout.tsx`), and aligned `app/llms.txt/route.ts` with canonical site anchors.
- **Latest Verification Results (2026-12-09):** `npm run lint` (`exit 0`, `0` errors via `.eslintrc.json`), `npm run typecheck` (`exit 0`), `npm run build` (`exit 0`, `27/27` routes on Next.js `14.2.35`, `87.3 kB` shared First Load JS), `68/68` combined regression tests passing across `19` suites (`116.5s`), `git diff --check` (`exit 0`), and `0` console errors/warnings with `overflowX: false`, local `LCP=80ms`, and `CLS=0`.

---

## 6. Related Package & Report Index

- **Markdown Documentation:** `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/FEATURES.md`, `docs/AI_SEARCH_LAB.md`, `docs/ASK_DIXITH.md`, `docs/DEVELOPMENT.md`, `docs/TESTING.md`, `docs/DEPLOYMENT.md`, `docs/ROADMAP.md`, `docs/CHANGELOG.md`
- **Audit & QA Reports:** `reports/phase-b-portfolio-quality-report.md`, `reports/search-universe-visual-fix-report.md`, `reports/documentation-accuracy-report.md`
- **Executive PDF Package:** `docs/pdf/` (`DIXITH-Master-Project-Documentation.pdf`, `DIXITH-Technical-Architecture.pdf`, `DIXITH-Integrations-Register.pdf`, `DIXITH-Development-Roadmap.pdf`)
