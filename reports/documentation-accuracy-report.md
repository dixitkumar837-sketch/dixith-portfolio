# Documentation Accuracy Report

This report audits the repository-accurate documentation system created for the `dixith-platform` repository against the actual source files, configuration, routes, tests, and environment variable usage on branch `main` (HEAD `3397f011a09bb9270bfb25691b2df388c8830f12` plus uncommitted local changes).

---

## 1. Files Created

1. `docs/PROJECT_DOCUMENTATION.md`
2. `docs/ARCHITECTURE.md`
3. `docs/DESIGN_SYSTEM.md`
4. `docs/FEATURES.md`
5. `docs/AI_SEARCH_LAB.md`
6. `docs/ASK_DIXITH.md`
7. `docs/DEVELOPMENT.md`
8. `docs/TESTING.md`
9. `docs/DEPLOYMENT.md`
10. `docs/ROADMAP.md`
11. `docs/CHANGELOG.md`
12. `reports/documentation-accuracy-report.md` (this report)

---

## 2. Files Updated

1. `README.md` (replaced the original 38-line `v0.1.0` placeholder stub with a repository-accurate documentation index, quick start, verified npm scripts, architecture overview, and research boundaries)

> No application source files (`app/`, `components/`, `lib/`, `data/`, `scripts/`), regression tests (`tests/`), `package.json`, `.env*`, or `evidence/` files were modified. Existing historical markdown files in `docs/` were left untouched.

---

## 3. Source Files Inspected

The documentation system was grounded directly in the following inspected files and reports:

- **Configuration & Package Metadata:**
  - `package.json`
  - `next.config.mjs`
  - `README.md` (prior 38-line baseline)
- **App & UI Entrypoints:**
  - `app/ask-dixith/actions.ts`
  - `components/ask-dixith/AskDixithShell.tsx`
  - Earlier-session UI/route files inspected on `main`: `app/page.tsx`, `app/about/page.tsx`, `components/navigation/Navbar.tsx`, `components/hero/HeroSection.tsx`, `components/hero/AISearchUniverseGraph.tsx`, `components/sections/CaseStudiesSection.tsx`
- **Ask DIXITH Pipeline & Grounding:**
  - `lib/ask-dixith/pipeline.ts`
  - `lib/ask-dixith/retrieval.ts`
  - `lib/ask-dixith/grounding.ts`
  - `lib/ask-dixith/claims.ts`
  - `lib/ask-dixith/providers/openai-compatible.ts`
  - `lib/ask-dixith/providers/mock-provider.ts`
- **Search, Semantic Indexing & Publication Gate:**
  - `lib/search.ts`
  - `lib/search/hybrid.ts`
  - `lib/semantic/config.ts`
  - `lib/research/publication-gate.ts`
- **Canonical Data & Types:**
  - `data/types.ts`
  - `data/experiments.ts`
  - `data/case-studies.ts`
  - `data/research.ts` / `data/professional-experience.ts` (publication status & schema alignment)
- **CLI Scripts & Regression Tests:**
  - `scripts/index-semantic.ts`
  - `scripts/research-capture.ts`
  - `tests/regression/retrieval-fallback.test.ts`
  - `tests/regression/answer-generation.test.ts`
- **QA & Visual Reports:**
  - `reports/search-universe-visual-fix-report.md`
  - `reports/phase-b-portfolio-quality-report.md`

---

## 4. Documentation Coverage

| Document | Scope Covered |
| --- | --- |
| `README.md` | Project overview, documentation index, quick start, verified npm scripts, high-level system & privacy boundaries |
| `docs/PROJECT_DOCUMENTATION.md` | Master repository guide tying together routes, architecture, data boundaries, scripts, and governance |
| `docs/ARCHITECTURE.md` | Next.js App Router layering, Server Actions, hybrid search + RRF pipeline, publication gate, and external package boundaries |
| `docs/DESIGN_SYSTEM.md` | Visual identity, Electric Blue accent direction, typography/spacing discipline, portrait integration, and `AISearchUniverseGraph` SVG geometry |
| `docs/FEATURES.md` | Implemented public features vs. gated/legacy/unimplemented features across portfolio routes and interactive components |
| `docs/AI_SEARCH_LAB.md` | Fail-closed publication lifecycle (`VALID_STATUS_TRANSITIONS`, `isIndexable`), `EXP-001` (`ACTIVE`), `IN_REVIEW` research items, capture CLI flags, and `evidence/` boundary |
| `docs/ASK_DIXITH.md` | End-to-end Ask DIXITH pipeline (`executeAskDixithPipeline`, `RETRIEVAL_ERROR` boundary, XML grounding sanitization, claim segmentation, `OpenAiCompatibleProvider` / `MockGroundedProvider`) |
| `docs/DEVELOPMENT.md` | Local setup, npm scripts, semantic index CLI, environment variable names, and coding/safety rules |
| `docs/TESTING.md` | Exact `npx tsx --test` suites (36 + 32 = 68 tests), absence of `npm test`, static checks (`typecheck`, `lint`, `build`, `git diff --check`), and multi-viewport visual QA |
| `docs/DEPLOYMENT.md` | `origin` remote, `main` branch baseline (`3397f01` + working tree note), `next.config.mjs` settings, env var names, and pre-release checklist |
| `docs/ROADMAP.md` | Strict separation of implemented features, `ACTIVE`/`IN_REVIEW`/`EVIDENCE_READY` gated items, missing conceptual items, and Phases C–F |
| `docs/CHANGELOG.md` | Git history (`90d6089`, `21f74e5`, `3397f01`) and unreleased working-tree milestones |
| `reports/documentation-accuracy-report.md` | Audit of created/updated docs, inspected files, coverage, unverified scope, and overview-vs-code conflicts |

---

## 5. Unverified Implementation Details

The following items were **not verified** in this documentation pass (either intentionally excluded by boundary constraints or not read in full):

1. **`evidence/` directory:** Intentionally never opened, listed, read, or modified per repository safety rules.
2. **`.env*` files:** Secret values were never read or printed; only `process.env.<NAME>` identifiers referenced in source code were documented.
3. **Full dynamic slug page bodies:** Deep line ranges (past ~line 170) inside `app/` dynamic slug routes and individual secondary detail views were not re-read in full during the documentation pass.
4. **Research capture internals:** `scripts/pilot-runner*.ts`, `lib/research/adapters.ts`, and `lib/research/capture-harness.ts` were only partially inspected / listed by structure.
5. **Live external LLM synthesis:** All automated verification uses `MockGroundedProvider`; live API behavior with `OpenAiCompatibleProvider` and `ASK_DIXITH_PROVIDER_API_KEY` against an external endpoint was not executed here.
6. **Live Vercel deployment state:** Remote Vercel build/deployment dashboards beyond the committed `3397f01` baseline were not queried.

---

## 6. Conflicts Found Between Overview Documentation & Actual Source Code

Comparing the earlier project overview document against the real repository revealed **9 concrete discrepancies** that the new documentation explicitly corrects:

1. **Navbar component path:** Overview referenced `components/hero/Navbar.tsx`; actual file lives at `components/navigation/Navbar.tsx`.
2. **Homepage section count:** Overview listed `8` homepage sections; actual `app/page.tsx` renders `10` sections (`HeroSection`, `PhilosophySection`, `AreasOfPracticeSection`, `AISearchUniverseSection`, `FeaturedResearchSection`, `AISearchLabSection`, `CaseStudiesSection`, `LatestInsightsSection`, `AboutSection`, `ConnectSection`).
3. **Experiments catalog (`EXP-001` / `EXP-002` / `EXP-003`):** Overview Section 3.2 described `EXP-001` ("Local SEO recommendations"), `EXP-002`, and `EXP-003`; actual `data/experiments.ts` contains only `EXP-001` (`same-question-six-systems`, `status: "ACTIVE"`), while `EXP-012`, `EXP-013`, and `EXP-014` live in `data/research.ts` (`status: "IN_REVIEW"`).
4. **`/about` Education section:** Overview Section 8 listed an Education section on `/about`; `app/about/page.tsx` has no education section and no education data exists in `data/`.
5. **`docs/` directory layout:** Overview Section 18 proposed nested subdirectories (`docs/{project,architecture,development,features,research,decisions}/`); the real `docs/` directory is flat, containing 25 historical phase documents alongside the 11 new root-level `docs/*.md` files.
6. **`npm test` vs. `npx tsx --test`:** Overview referenced test suites alongside npm workflows; `package.json` defines no `test` script, so regression tests run directly via `npx tsx --test`.
7. **Legacy `case-studies.ts` vs. `professional-experience.ts`:** `data/case-studies.ts` remains as a legacy compatibility module, whereas `CaseStudiesSection.tsx` and `/professional-experience` read from `data/professional-experience.ts` and `next.config.mjs` permanently redirects `/case-studies/*` to `/professional-experience/*`.
8. **`AISearchUniverseGraph.tsx` placement & SVG geometry:** `AISearchUniverseGraph.tsx` was moved out of `HeroSection` into `AISearchUniverseSection` (`#search-universe`) and uses `viewBox="0 0 1000 420"`, `preserveAspectRatio="xMidYMid meet"`, and `gradientUnits="userSpaceOnUse"` rather than `viewBox="0 0 100 100"` / `preserveAspectRatio="none"`.
9. **Pre-existing historical docs in `docs/`:** `docs/` already contained `25` historical phase/architecture markdown files (such as `docs/ask-dixith-architecture.md` and `docs/phase-*.md`), which are preserved intact rather than replaced.
