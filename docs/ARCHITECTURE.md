# DIXITH — System & Application Architecture

## 1. Real Repository Structure

Reconciled directly against the workspace (`evidence/` omitted per protection policy):

```text
c:\paila Dixith kumar\
├── app/
│   ├── globals.css
│   ├── layout.tsx                        # Root layout, Google Fonts, JSON-LD Person/WebSite, Navbar, Footer
│   ├── not-found.tsx                     # HTTP 404 screen (noindex, follow)
│   ├── page.tsx                          # Homepage (10 ordered editorial sections + WebPage JSON-LD)
│   ├── robots.ts                         # MetadataRoute.Robots generator
│   ├── sitemap.ts                        # MetadataRoute.Sitemap (static pages + PUBLISHED slugs only)
│   ├── about/page.tsx                    # Full executive profile + sidebar portrait
│   ├── ai-search-lab/
│   │   ├── page.tsx                      # AI Search Lab archive
│   │   └── [slug]/page.tsx               # Experiment protocol + SystemMatrix
│   ├── articles/
│   │   ├── page.tsx                      # Articles archive (getPublishedArticles)
│   │   └── [slug]/page.tsx               # Article detail template
│   ├── ask-dixith/
│   │   ├── actions.ts                    # "use server" Server Action -> executeAskDixithPipeline
│   │   └── page.tsx                      # Ask DIXITH Q&A page
│   ├── guides/
│   │   ├── page.tsx                      # Guides archive (getPublishedGuides)
│   │   └── [slug]/page.tsx               # Guide detail template
│   ├── llms.txt/route.ts                 # Force-static text/plain LLM discovery index
│   ├── professional-experience/
│   │   ├── page.tsx                      # Professional Experience index
│   │   └── [slug]/page.tsx               # Published architecture detail pages
│   ├── research/
│   │   ├── page.tsx                      # Research Archive
│   │   └── [slug]/page.tsx               # Research protocol detail pages
│   └── search/page.tsx                   # Server-rendered search UI (keyword + opt-in hybrid)
├── components/
│   ├── ask-dixith/                       # Client Ask DIXITH shell, reducer state, answer/source panels
│   ├── case-studies/
│   │   └── CaseStudiesSection.tsx        # Homepage Professional Experience cards (#experience)
│   ├── hero/
│   │   ├── AISearchUniverseGraph.tsx     # Interactive SVG graph (1000x420 viewBox, 12 nodes, mobile flow)
│   │   ├── AboutSection.tsx              # Homepage About brief + principles (#about)
│   │   ├── AreasOfPracticeSection.tsx    # 6 practice domains list
│   │   ├── ConnectSection.tsx            # Homepage CTA card (#connect)
│   │   ├── HeroSection.tsx               # 7/5 hero composition with Next.js Image portrait
│   │   └── PhilosophySection.tsx         # 4-stage Search -> Answers editorial band
│   ├── navigation/
│   │   ├── Footer.tsx                    # Global footer
│   │   ├── KnowledgeNodeLogo.tsx         # Geometric SVG 'D' node mark + wordmark
│   │   └── Navbar.tsx                    # Fixed sticky navbar + lg breakpoint drawer + Escape/aria-current
│   ├── research/
│   │   ├── FeaturedResearchSection.tsx   # 3-card featured research section (#research)
│   │   └── LatestInsightsSection.tsx     # Planned editorial dispatches (#insights)
│   ├── search-lab/
│   │   ├── AISearchLabSection.tsx        # Homepage lab showcase (#search-lab)
│   │   └── SystemMatrix.tsx              # 6-system evaluation matrix component
│   ├── ui/                               # Reusable primitives: Badge, Button, Container, SectionHeader
│   └── visualizations/
│       └── AISearchUniverseSection.tsx   # #search-universe wrapper embedding AISearchUniverseGraph
├── data/
│   ├── articles.ts, authors.ts, case-studies.ts, experiments.ts, guides.ts
│   ├── navigation.ts, professional-experience.ts, research.ts, sources.ts, topics.ts
│   ├── types.ts                          # Canonical entity models + isIndexable()
│   ├── ask-dixith-types.ts               # Ask DIXITH pipeline, provider, grounding, & claim types
│   ├── research-protocol-types.ts        # Capture & evidence protocol types
│   └── derived/
│       ├── semantic-index.json           # Precomputed 384-d semantic vectors for PUBLISHED content
│       └── semantic-evaluation.json      # Semantic benchmark dataset output
├── docs/                                 # Historical phase specs + standardized project docs
├── lib/
│   ├── content-utils.ts                  # Entity resolution (resolveEntity) & relationship graph helpers
│   ├── schema.ts                         # JSON-LD generators (Person, WebSite, WebPage, Article, TechArticle, BreadcrumbList)
│   ├── search.ts                         # Deterministic weighted lexical + taxonomy-alias search
│   ├── site-config.ts                    # Canonical SITE_CONFIG
│   ├── utils.ts                          # Tailwind cn() helper (clsx + tailwind-merge)
│   ├── ask-dixith/                       # Pipeline, retrieval adapter, grounding validator, claims, providers
│   ├── research/                         # Evidence model, publication gate, capture harness & adapters
│   ├── search/                           # Hybrid RRF fusion, lexical quality gate, mode parser
│   └── semantic/                         # Chunking, Xenova/all-MiniLM-L6-v2 embedder, LocalVectorStore
├── public/images/
│   └── dixith-kumar-portrait.jpg         # 768x1024 personal portrait
├── reports/                              # Visual QA, Phase B, and documentation accuracy reports
├── scripts/                              # CLI tools for semantic indexing and research capture
├── tests/regression/                     # Permanent node:test regression suites (retrieval & answer-generation)
├── .eslintrc.json                        # ESLint config (next/core-web-vitals + next/typescript, warn legacy rules)
├── next.config.mjs                       # AVIF/WebP image formats, ONNX server external packages, redirects
├── tailwind.config.ts                    # Custom brand tokens, fonts, radii, spacing
├── tsconfig.json                         # Strict TypeScript + @/* path alias
└── package.json                          # Dependencies and scripts
```

*(Note: `data/case-studies.ts` is retained as a legacy compatibility module; active UI routes and `CaseStudiesSection.tsx` read `data/professional-experience.ts` and `/case-studies/*` URLs are permanently redirected in `next.config.mjs`.)*

---

## 2. Homepage Composition & Component Relationships

`app/page.tsx` renders 10 ordered vertical sections inside `<main id="main-content">`:

1. **`HeroSection`:** 7/5 desktop grid displaying positioning copy, primary CTAs (`#research`, `#search-lab`), and the personal portrait (`public/images/dixith-kumar-portrait.jpg`) framed without overlay text.
2. **`PhilosophySection`:** 4-column progression (`01 SEARCH` → `02 DISCOVERY` → `03 KNOWLEDGE` → `04 ANSWERS`).
3. **`AreasOfPracticeSection`:** Structured list of 6 core disciplines (`AI Search Strategy`, `Enterprise SEO`, `Technical SEO`, `AEO + GEO`, `International SEO`, `Search Experience`).
4. **`AISearchUniverseSection` (`#search-universe`):** Embeds the client-interactive `AISearchUniverseGraph` component (`USER` → `USER INTENT` → `ENTITIES`/`AUTHORITY`/`CONTENT` → 6 AI Engines → `ANSWERS`).
5. **`FeaturedResearchSection` (`#research`):** Renders `FEATURED_RESEARCH` (`EXP-014`, `EXP-013`, `EXP-012`) linking to `/research/[slug]`.
6. **`AISearchLabSection` (`#search-lab`):** Contrasts completed research vs. active testing (`DISTINCTION` banner) and renders `LAB_EXPERIMENTS` (`EXP-001`) linking to `/ai-search-lab/[slug]`.
7. **`CaseStudiesSection` (`#experience`):** Renders published `PROFESSIONAL_EXPERIENCES` (`PE-001`, `PE-002`, `PE-003`) linking to `/professional-experience/[slug]`.
8. **`LatestInsightsSection` (`#insights`):** Lists `LATEST_INSIGHTS` (`INS-001`–`INS-003`) explicitly labeled `Planned`.
9. **`AboutSection` (`#about`):** Pairs a complementary text-only **Executive Profile** card (`CORE BACKGROUND`, `RESEARCH INITIATIVE`, `PROFESSIONAL DIRECTION`) on the left with operating philosophy (`SITE_CONFIG.philosophy`), 6 principles, and `/about` CTA on the right—avoiding portrait duplication on the homepage.
10. **`ConnectSection` (`#connect`):** Direct consultation CTAs linking to LinkedIn and WhatsApp (`target="_blank" rel="noopener noreferrer"`).

---

## 3. Data & Server Boundaries

- **Server-Only Sensitive Modules:**
  - `lib/ask-dixith/*`, `lib/semantic/*`, and `lib/research/*` run on the server (`app/ask-dixith/actions.ts`, `app/search/page.tsx`).
  - `next.config.mjs` marks `@huggingface/transformers` and `onnxruntime-node` under `experimental.serverComponentsExternalPackages` so native ONNX/transformer binaries remain server-external.
  - Client components in `components/ask-dixith/` (`"use client"`) communicate with the server pipeline exclusively through the `askDixithAction(query)` Server Action and never read `process.env`, vector stores, or provider API keys.
- **Canonical Entity Resolution (`lib/content-utils.ts`):**
  - Disambiguates entities explicitly via `(EntityType, id)` rather than relying solely on string ID prefixes (necessary because both `EXP-001` in `experiments` and `EXP-012..014` in `research` share the `EXP-` prefix).
- **Publication Gatekeeper (`isIndexable` in `data/types.ts`):**
  - Enforced across `app/sitemap.ts`, `lib/search.ts`, `lib/search/hybrid.ts`, `lib/semantic/indexer.ts`, `lib/ask-dixith/retrieval.ts`, `lib/ask-dixith/pipeline.ts`, `lib/ask-dixith/grounding.ts`, and page-level `robots` metadata.
