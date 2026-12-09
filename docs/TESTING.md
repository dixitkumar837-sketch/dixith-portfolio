# Testing & Quality Assurance

This document records the automated test suites, static checks, build checks, and browser QA procedures verified in this repository.

## 1. NPM Script Availability

Inspecting `package.json` (`dixith-platform` v`0.1.0`) shows the following scripts:

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `next dev` | Start local development server |
| `build` | `next build` | Production Next.js build, type-validity check, and route generation |
| `start` | `next start` | Serve production build locally |
| `lint` | `next lint` | Next.js ESLint check via `.eslintrc.json` (`next/core-web-vitals`, `next/typescript`) |
| `typecheck` | `tsc --noEmit` | Run strict TypeScript type checking |
| `search:index` | `npx tsx scripts/index-semantic.ts` | Build local semantic index (`--dry-run`, `--force`, `--verbose`) |
| `research:capture` | `npx tsx scripts/research-capture.ts` | Run research capture CLI (`--dry-run` default; `--live` blocked) |
| `research:capture:assisted` | `npx tsx scripts/research-capture-assisted.ts` | Run assisted research capture CLI |

> **Important:** `package.json` does **not** define an `npm test` script. Regression suites are executed directly via `npx tsx --test`. `.eslintrc.json` configures `eslint` (`^8.57.1`) + `eslint-config-next` (`^14.2.35`) with legacy `@typescript-eslint/no-explicit-any`, `@typescript-eslint/no-unused-vars`, and `prefer-const` set to `warn` so `npm run lint` enforces React/Next rules without modifying quarantined modules.

---

## 2. Automated Regression Suites

### 2.1 Retrieval Fallback Suite (Phase 9.1 / 9.2)

- **File:** `tests/regression/retrieval-fallback.test.ts`
- **Command:**
  ```bash
  npx tsx --test tests/regression/retrieval-fallback.test.ts
  ```
- **Scope (`36` tests across `12` scenarios + subtests):**
  - `HYBRID` mode fallback behavior when semantic vector search is missing, malformed, or zero-byte.
  - `SEMANTIC` mode fail-closed behavior.
  - Unpublished and quarantine entity isolation (confirming non-`PUBLISHED` items are excluded).
  - `RETRIEVAL_ERROR` pipeline boundary behavior (ensuring LLM synthesis is skipped when retrieval fails).

### 2.2 Answer Generation Suite (Phase A)

- **File:** `tests/regression/answer-generation.test.ts`
- **Command:**
  ```bash
  npx tsx --test tests/regression/answer-generation.test.ts
  ```
- **Scope (`32` tests across Groups A–E, `6` suites):**
  - **Group A:** Provider execution, timeout fail-closed fallback, `NO_RELEVANT_CONTENT` / `RETRIEVAL_ERROR` LLM skip guarantees.
  - **Group B:** Provider JSON/empty-output validation, citation integrity, duplicate/unretrieved entity rejection, and B.8 `isIndexable` status enforcement.
  - **Group C:** Security & disclosure guards rejecting Windows paths, `file:///` URIs, API keys/bearer patterns, and 64-character SHA-256 hashes; XML grounding isolation.
  - **Group D:** Phase 8N claim-level support classification (`SUPPORTED`, `PARTIALLY_SUPPORTED`, `UNSUPPORTED`, `UNCITED`, `MIXED`) and transitional sentence filtering.
  - **Group E:** State & metadata consistency (`modelProvider: null` on fallback, `answerStatus` retrieval semantics).
  - Uses `MockGroundedProvider` (`lib/ask-dixith/providers/mock-provider.ts`) rather than making live external LLM API calls.

### 2.3 Latest Combined Verification Results (2026-12-09)

```bash
npm run lint
npm run typecheck
npm run build
npx tsx --test tests/regression/retrieval-fallback.test.ts tests/regression/answer-generation.test.ts
git diff --check
```

**Observed Results (Live Run on `main` + Working Tree):**
- `npm run lint` (`next lint`): **Passed** (`exit code 0`, `0` errors; non-blocking legacy `warn`-level lint notices remain in pre-existing files).
- `npm run typecheck`: **Passed** (`exit code 0`).
- `npm run build` (`Next.js 14.2.35`): **Passed** (`exit code 0`), `27/27` routes compiled, shared First Load JS `87.3 kB`.
- `npx tsx --test tests/regression/retrieval-fallback.test.ts tests/regression/answer-generation.test.ts`: **Passed** (`68` tests across `19` suites — `68 passed, 0 failed, 0 cancelled, 0 skipped, 0 todo`; total duration `116450.7704ms`).
- `git diff --check`: **Passed** (`exit code 0`, standard Windows CRLF warnings only).

---

## 3. Multi-Viewport Visual & Performance QA (`reports/phase-b-portfolio-quality-report.md`)

Verified against a running local production server (`npm run build` + `npm run start`) during Phase B QA:

| Viewport | Scope Verified | Observed Outcome |
| --- | --- | --- |
| Desktop `1440 × 900` | Hero portrait, Navbar, `#search-universe` graph (`24` circles, `maxRatioDeviation: 0`, `AUTHORITY` focus `5` edges), `/about` portrait (`complete: true`) | Passed (`0` console errors/warnings, `overflowX: false`, local `LCP=80ms`, `CLS=0`) |
| Laptop `1366 × 768` | Hero above-fold portrait fit (`figRect.bottom = 727.16 <= 768`), Navbar alignment | Passed (`overflowX: false`) |
| Tablet `768 × 1024` | Fixed Navbar after `lg:` breakpoint update (`headerHeight: 80px`, single-row controls, zero `"Connect →"` clipping) | Passed (`overflowX: false`) |
| Mobile `390 × 844` | Hero vertical stacking, `Escape`-key drawer close, `#search-universe` 5-stage view, `/about` portrait | Passed (`0` console errors/warnings, `overflowX: false`) |
| Small Mobile `360 × 800` | `/`, `/professional-experience`, `/search?q=healthcare`, `/ai-search-lab/same-question-six-systems`, `/ask-dixith` | Passed (`overflowX: false`, `scrollWidth: 360`) |

---

## 4. Testing Boundaries & Rules

1. **No `evidence/` access:** `evidence/` is user-owned and untracked; tests and QA scripts must never read, modify, or stage files inside `evidence/`.
2. **Offline / Mocked LLM Execution:** Regression tests rely on `MockGroundedProvider` and must not invoke external paid APIs.
3. **Fail-Closed Publication Gate:** Any test asserting public indexability must honor `isIndexable(status) === (status === "PUBLISHED")` (`data/types.ts`, `lib/research/publication-gate.ts`).
