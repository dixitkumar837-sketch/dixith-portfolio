# Project Roadmap

This roadmap separates **completed baseline & Phase B deliverables** from **gated/in-review research queues** and **planned future phases**.

---

## 1. Completed & Verified Work

### Committed Baseline (`main` through `3397f01`)
- [x] **Next.js App Router Foundation:** `27` routes built cleanly (`app/page.tsx` with `10` homepage sections + subpages + discovery endpoints).
- [x] **Controlled Hybrid Search (`90d6089`):** Weighted lexical search (`lib/search.ts`), `DIXITH_TAXONOMY_ALIASES`, 384-dim `Xenova/all-MiniLM-L6-v2` embeddings, and RRF blending (`lib/search/hybrid.ts`, `lib/semantic/config.ts`).
- [x] **Ask DIXITH Grounded Synthesis (`21f74e5`, `3397f01`):** Server Action (`app/ask-dixith/actions.ts`), `RETRIEVAL_ERROR` exception boundary, XML grounding validation (`lib/ask-dixith/grounding.ts`), claim-support segmentation (`lib/ask-dixith/claims.ts`), and `OpenAiCompatibleProvider` / `MockGroundedProvider`.
- [x] **Fail-Closed Publication Gate:** `isIndexable(status) === (status === "PUBLISHED")` enforced across sitemaps, search, and RAG retrieval (`lib/research/publication-gate.ts`).
- [x] **Phase 9.1 / 9.2 Retrieval Regression Suite:** `36` passing tests in `tests/regression/retrieval-fallback.test.ts`.

### Completed Working-Tree Deliverables (Above `3397f01`, Pending Release Commit)
- [x] **Phase A Answer-Generation Regression Suite:** `32` passing tests across Groups A–E in `tests/regression/answer-generation.test.ts` (including hardened B.8 publication status validation). Combined suite: `68` passing tests across `19` suites.
- [x] **Personal Portrait Integration & Preload Polish:** Integrated `public/images/dixith-kumar-portrait.jpg` (`768×1024`) into `HeroSection.tsx` and `/about` (`app/about/page.tsx`) with `preloadLinks: 0` warning resolution.
- [x] **AI Search Universe SVG Remediation:** Updated `components/hero/AISearchUniverseGraph.tsx` to `viewBox="0 0 1000 420"`, `preserveAspectRatio="xMidYMid meet"`, and `gradientUnits="userSpaceOnUse"` (`reports/search-universe-visual-fix-report.md`).
- [x] **Phase B Portfolio Quality, UX, SEO & Launch Readiness:** Completed responsive tablet `Navbar` (`lg:`), `aria-current="page"`, `Escape` drawer handling, anchor `scroll-mt`, design-token cleanup, WCAG AA `#3B82F6` contrast, SEO title deduplication, `Person` schema portrait + `llms.txt` updates, and 5-viewport browser QA (`reports/phase-b-portfolio-quality-report.md`).
- [x] **ESLint & Release-Readiness Configuration:** Added `eslint@^8.57.1` + `eslint-config-next@^14.2.35` (`devDependencies`), `.eslintrc.json`, and escaped JSX quotes in `app/search/page.tsx`.
- [x] **Build & Verification Pass (2026-12-09):** `npm run lint` (`exit 0`, `0` errors), `npm run typecheck` (`exit 0`), `npm run build` (`exit 0`, `27/27` routes on Next.js `14.2.35`), and `68/68` regression tests passing (`116.5s`).
- [x] **Repository-Accurate Documentation & PDF Package:** Updated `README.md`, maintained `11` `docs/*.md` specifications, created `reports/documentation-accuracy-report.md`, and generated `4` executive PDFs under `docs/pdf/`.

---

## 2. Gated / Non-Public / Not Yet Implemented Items

To keep documentation strictly honest, the following items are **not** publicly launched or implemented in code today:

| Item | Current Repository State |
| --- | --- |
| `EXP-001` (`same-question-six-systems`) | Exists in `data/experiments.ts` with `status: "ACTIVE"` (not `PUBLISHED`) |
| `EXP-012`, `EXP-013`, `EXP-014` | Exist in `data/research.ts` with `status: "IN_REVIEW"` (not `PUBLISHED`) |
| `INS-001`–`INS-003`, `GUI-001`–`GUI-002` | Exist with `status: "DRAFT"` (gated behind In-Review / Planned UI) |
| `EVIDENCE_READY` research records | Held behind `lib/research/publication-gate.ts` until explicitly `PUBLISHED` |
| `EXP-002` & `EXP-003` | Not present in `data/experiments.ts` |
| Live `ASK_DIXITH_PROVIDER_API_KEY` synthesis | Implemented in `OpenAiCompatibleProvider`, but automated tests use `MockGroundedProvider`; live API execution requires runtime env configuration |
| Cloud semantic / capture live adapters | `gemini`, `openai`, `cloudflare`, `supabase` return `null` in factories; 6 `CaptureAdapter` classes throw on non-`dryRun` execution |
| Standalone "Search Intelligence Platform" | Conceptual/planned only; no dedicated route or package exists |
| `/about` Education section | Not present in `app/about/page.tsx` or `data/` |

---

## 3. Current Release Priorities & Planned Future Phases

### Immediate Pre-Commit / Release Gate
- [ ] Review working-tree diffs cleanly and separate scoped commits while keeping `evidence/` and `.env*` untracked/ignored.
- [ ] Push `main` to `origin` and verify production deployment, `/case-studies/*` redirects, and live CWV on Vercel.

### Phase C — Research Publication & Lab Expansion
- [ ] Complete editorial review and evidence verification for `IN_REVIEW` research items (`EXP-012`, `EXP-013`, `EXP-014`) before promoting eligible items via `EVIDENCE_READY` → `PUBLISHED`.
- [ ] Introduce additional structured experiments (`EXP-002`, `EXP-003`) once capture runs and evidence audits are complete.
- [ ] Refresh `data/derived/semantic-index.json` via `npm run search:index` only for newly `PUBLISHED` entries.

### Phase D — Professional Experience & Case Study Modernization
- [ ] Draft and selectively publish `INS-*` articles and `GUI-*` implementation guides.
- [ ] Retire legacy `data/case-studies.ts` compatibility helpers while preserving permanent `/case-studies/*` → `/professional-experience/*` redirects in `next.config.mjs`.

### Phase E — Ask DIXITH Live Production Enablement
- [ ] Configure production environment credentials (`ASK_DIXITH_PROVIDER_API_KEY`, `ASK_DIXITH_MODEL`, `ASK_DIXITH_PROVIDER_BASE_URL`) in Vercel and verify live synthesis under the `25000ms` timeout budget.
- [ ] Implement cloud vector/embedding adapters if corpus size outgrows `data/derived/semantic-index.json`.

### Phase F — Ongoing Platform & Research Operations
- [ ] Maintain `docs/CHANGELOG.md`, `reports/documentation-accuracy-report.md`, and `docs/pdf/` alongside future releases.
