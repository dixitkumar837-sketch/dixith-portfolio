# DIXITH — Features & Public Surfaces

This document inventories every implemented public feature and clearly separates **implemented** behavior from **planned / non-public** items.

---

## 1. Navigation & Global Shell

- **Sticky Responsive Navbar (`components/navigation/Navbar.tsx`):**
  - Displays the custom `KnowledgeNodeLogo` (`DIXITH` / `AI SEARCH STRATEGIST`), 6 primary links (`Research`, `AI Search Lab`, `Articles`, `Guides`, `Professional Experience`, `About`), and 3 utility/action links (`Search`, `Ask DIXITH`, `Connect →`).
  - Uses the `lg` (`1024px`) breakpoint for full horizontal navigation so tablet widths (`768px–1023px`) receive the collapsible drawer instead of clipped or wrapped buttons.
  - Highlights active routes via `usePathname()` + `aria-current="page"` and closes the drawer on navigation or `Escape`.
- **Footer (`components/navigation/Footer.tsx`):** Brand philosophy, full navigation list, authority channel links (`LinkedIn`, `WhatsApp`, `GitHub`), and WCAG/Zero-Tracking statement.

---

## 2. Homepage (`/`)

1. **Hero Section (`components/hero/HeroSection.tsx`):**
   - 7/5 desktop split (`SEARCH FORWARD` headline, `AI SEARCH STRATEGIST`, positioning statement, `#research` & `#search-lab` CTAs on the left; framed 3:4 portrait of Dixith Kumar on the right with `<figcaption>` below).
   - Mobile vertical stack renders headline, statement, and CTAs before the portrait.
2. **Search Forward Philosophy (`components/hero/PhilosophySection.tsx`):** 4-step editorial transition (`01 SEARCH` → `02 DISCOVERY` → `03 KNOWLEDGE` → `04 ANSWERS`).
3. **Areas of Practice (`components/hero/AreasOfPracticeSection.tsx`):** 6 core capabilities (`AI Search Strategy`, `Enterprise SEO`, `Technical SEO`, `AEO + GEO`, `International SEO`, `Search Experience`).
4. **AI Search Universe (`components/visualizations/AISearchUniverseSection.tsx` & `components/hero/AISearchUniverseGraph.tsx`):**
   - Desktop/tablet (`sm+`): Interactive `1000 × 420` SVG graph (`preserveAspectRatio="xMidYMid meet"`) with 12 nodes (24 `<circle>` elements), 21 edges, `userSpaceOnUse` active gradient highlighting horizontal/vertical/diagonal connections, keyboard `tabIndex={0}` focus support, and live footer readout.
   - Mobile (`< sm`): Streamlined 5-stage vertical card breakdown.
   - Screen readers & crawlers: Full `sr-only` ordered pipeline breakdown.
5. **Featured Research (`components/research/FeaturedResearchSection.tsx`):** Displays `EXP-014`, `EXP-013`, `EXP-012` with `IN REVIEW` labels linking to `/research/[slug]`.
6. **AI Search Lab (`components/search-lab/AISearchLabSection.tsx`):** Clarifies `RESEARCH` vs. `AI SEARCH LAB` and presents `EXP-001` with its 6 target engines.
7. **Professional Experience (`components/case-studies/CaseStudiesSection.tsx`):** Displays `PE-001`, `PE-002`, and `PE-003` (`PUBLISHED`) with areas of responsibility and technical focus.
8. **Latest Insights (`components/research/LatestInsightsSection.tsx`):** Previews `INS-001`–`INS-003` explicitly badged `Planned` (not linked while `DRAFT`).
9. **About Dixith (`components/hero/AboutSection.tsx`):** Pairs an **Executive Profile** briefing card (`CORE BACKGROUND`, `RESEARCH INITIATIVE`, `PROFESSIONAL DIRECTION`) with philosophy and principles, avoiding portrait duplication.
10. **Connect (`components/hero/ConnectSection.tsx`):** Direct LinkedIn and WhatsApp inquiry CTAs (`target="_blank" rel="noopener noreferrer"`).

---

## 3. Dedicated Public Subpages

- **`/about` (`app/about/page.tsx`):** Multi-section strategic profile covering introduction, AEO entity definition cards (`WHO IS DIXITH KUMAR?`, `WHAT DOES HE DO?`, `WHAT IS DIXITH?`), Search Forward Philosophy, Practice Areas, Research Topics, AI Search Lab systems, Professional Experience disclaimer, Independent Builds (`/ai-search-lab`, `/research`, `/#search-universe`, `/llms.txt`), sidebar Portrait (`#portrait`), Core Principles, and Direct Channels (`#connect`).
- **`/professional-experience` & `/professional-experience/[slug]`:** Published field architectures for Healthcare Search (`PE-001`), International Search (`PE-002`), and E-Commerce Generative Discovery (`PE-003`), intentionally omitting client names and private commercial metrics.
- **`/research` & `/research/[slug]`:** Research specification archive (`EXP-012`, `EXP-013`, `EXP-014`, `IN_REVIEW`, `noindex`).
- **`/ai-search-lab` & `/ai-search-lab/[slug]`:** Active lab environment (`EXP-001`, `ACTIVE`, `noindex`) with `SystemMatrix`.
- **`/articles` & `/guides`:** Published archive gates currently showing graceful In-Review notices because `INS-001`–`INS-003` and `GUI-001`–`GUI-002` are `DRAFT` (`noindex` on `[slug]`).
- **`/search` (`app/search/page.tsx`):** Server-rendered `GET` search supporting `keyword` (default) and opt-in `hybrid` mode (`?mode=hybrid`), entity-type filtering, taxonomy aliases, and `noindex, follow`.
- **`/ask-dixith` (`app/ask-dixith/page.tsx`):** Interactive grounded Q&A interface backed by `askDixithAction` (`index, follow`).
- **Machine-Readable Discovery:** `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and `/case-studies/*` permanent redirects.
