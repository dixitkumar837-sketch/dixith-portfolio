# DIXITH

> **Search Forward** — Personal portfolio, AI Search research hub, and grounded knowledge platform of **Dixith Kumar** (`AI Search Strategist`).

DIXITH presents digital strategy, enterprise and technical SEO frameworks, AI Search / AEO / GEO research, the **AI Search Lab** experimentation environment, and **Ask DIXITH** (a publication-gated retrieval and grounded synthesis interface).

---

## Ecosystem Boundaries

DIXITH separates three distinct initiatives:

1. **DIXITH Portfolio (This Repository):** Personal brand, professional experience frameworks, published research showcase, and public knowledge interfaces.
2. **AI Search Lab (`/ai-search-lab`, `/#search-lab`):** An experimentation initiative within DIXITH studying citation behavior, entity recognition, and answer synthesis across six AI systems (`Google AI Overview`, `ChatGPT`, `Perplexity`, `Claude`, `Gemini`, `Microsoft Copilot`).
3. **Search Intelligence Platform:** A separate commercial product concept that is **not** part of this repository or Ask DIXITH.

Only explicitly `PUBLISHED` content is indexable by search engines or retrievable through `/search` and `/ask-dixith`. `DRAFT`, `IN_REVIEW`, `ACTIVE`, and quarantined `evidence/` artifacts remain non-public.

---

## Tech Stack

- **Framework:** Next.js `14.2.15` (App Router, `next@14.2.35` resolved in lockfile)
- **UI Library:** React `18.3.1`, TypeScript `5.6.3`
- **Styling:** Tailwind CSS `3.4.14`, `clsx`, `tailwind-merge`, `lucide-react`
- **Embeddings / Semantic Retrieval:** `@huggingface/transformers` `4.3.0` (`Xenova/all-MiniLM-L6-v2` local index CLI)
- **Test Runner:** Node built-in test runner via `npx tsx --test`

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Type check
npm run typecheck

# Production build
npm run build

# Run regression suites (no npm test script is configured)
npx tsx --test tests/regression/retrieval-fallback.test.ts tests/regression/answer-generation.test.ts
```

---

## Documentation Index

- [Project Documentation](docs/PROJECT_DOCUMENTATION.md) — Vision, scope, ecosystem boundaries, routes, and governance
- [Architecture](docs/ARCHITECTURE.md) — Directory layout, App Router routes, component graph, and data flow
- [Design System](docs/DESIGN_SYSTEM.md) — Typography, color tokens, spacing, accessibility, and reusable UI primitives
- [Features](docs/FEATURES.md) — Implemented homepage sections, subpages, visualization, and search/QA interfaces
- [AI Search Lab](docs/AI_SEARCH_LAB.md) — Benchmark systems, `EXP-001` protocol, research lifecycle, and evidence isolation
- [Ask DIXITH](docs/ASK_DIXITH.md) — Retrieval modes, context assembly, grounding validation, claim support, and fallback behavior
- [Development](docs/DEVELOPMENT.md) — Local setup, scripts, asset rules, and environment variable names
- [Testing](docs/TESTING.md) — Phase A and Phase 9.1/9.2 regression suites and QA checks
- [Deployment](docs/DEPLOYMENT.md) — GitHub remote, Vercel hosting configuration, build checks, and release workflow
- [Roadmap](docs/ROADMAP.md) — Completed milestones, Phase B completion status, and planned future phases
- [Changelog](docs/CHANGELOG.md) — Chronological summary of implemented repository milestones
- [Phase B Quality Report](reports/phase-b-portfolio-quality-report.md) — Full Phase B UX, SEO, accessibility, responsive QA, and Core Web Vitals findings
- [Documentation Accuracy Report](reports/documentation-accuracy-report.md) — Reconciliation of project specs against source code
- **PDF Package (`docs/pdf/`):** [Master Project PDF](docs/pdf/DIXITH-Master-Project-Documentation.pdf) · [Technical Architecture PDF](docs/pdf/DIXITH-Technical-Architecture.pdf) · [Integrations Register PDF](docs/pdf/DIXITH-Integrations-Register.pdf) · [Development Roadmap PDF](docs/pdf/DIXITH-Development-Roadmap.pdf)

---

## Repository Status

- **Package:** `dixith-platform` v`0.1.0` (`private: true`)
- **Remote:** `https://github.com/dixitkumar837-sketch/dixith-portfolio.git` (`main`)
- **Deployment Target:** Vercel (canonical fallback URL: `https://dixith.ai`)
