# DIXITH — AI Search Lab

**Route:** `/ai-search-lab`, `/ai-search-lab/[slug]`<br>
**Homepage Anchor:** `/#search-lab`<br>
**Data Sources:** `data/experiments.ts`, `data/research.ts`, `data/research-protocol-types.ts`, `lib/research/`

---

## 1. Purpose & Conceptual Separation

AI Search Lab is the live experimentation initiative within the DIXITH portfolio:

- **Research Archive (`/research`)** documents structured protocols and findings (`What was learned`).
- **AI Search Lab (`/ai-search-lab`)** houses active multi-system query experiments (`What is currently being tested`).
- **Search Intelligence Platform** is a separate commercial product concept and is **not** part of AI Search Lab or Ask DIXITH.

---

## 2. Canonical Evaluated Systems (`6`)

Defined in `data/research-protocol-types.ts` (`CANONICAL_AI_SEARCH_SYSTEMS`), `data/experiments.ts`, `components/search-lab/SystemMatrix.tsx`, and `components/hero/AISearchUniverseGraph.tsx`:

1. `Google AI Overview`
2. `ChatGPT`
3. `Perplexity`
4. `Claude`
5. `Gemini`
6. `Microsoft Copilot`

---

## 3. Current Experiments & Research Protocols in Code

Verified directly from `data/experiments.ts` and `data/research.ts` (note: earlier narrative outlines referenced `EXP-002`/`EXP-003`, which do **not** exist in the codebase):

| ID | Collection | Slug | Status | Public Indexing |
|---|---|---|---|---|
| `EXP-001` | `LAB_EXPERIMENTS` (`data/experiments.ts`) | `same-question-six-systems` | `ACTIVE` | Listed on `/ai-search-lab` and `/#search-lab`; `[slug]` page sets `robots: index: false` and excluded from `sitemap.xml`, `/search`, and Ask DIXITH |
| `EXP-014` | `RESEARCH_ITEMS` (`data/research.ts`) | `citation-patterns-across-ai-search-systems` | `IN_REVIEW` | Listed on `/research` and `/#research`; `[slug]` page sets `robots: index: false` and excluded from `sitemap.xml`, `/search`, and Ask DIXITH |
| `EXP-013` | `RESEARCH_ITEMS` (`data/research.ts`) | `how-entities-influence-ai-search-visibility` | `IN_REVIEW` | Same as above |
| `EXP-012` | `RESEARCH_ITEMS` (`data/research.ts`) | `testing-generative-engine-visibility` | `IN_REVIEW` | Same as above |

---

## 4. Publication Gate & Evidence Protection (`lib/research/`)

- **Lifecycle State Machine (`lib/research/publication-gate.ts`):** `DRAFT` → `IN_REVIEW` → `EVIDENCE_READY` → `PUBLISHED` (no implicit auto-promotion; `EVIDENCE_READY` stays strictly non-public until explicitly transitioned to `PUBLISHED`).
- **Evidence Validation (`lib/research/evidence-model.ts`):** Validates `EvidencePack` completeness, findings/interpretations grounding, and rejects quarantined or integrity-violating artifacts (`validateQuarantineIsolation`).
- **Offline-Default Capture CLI (`scripts/research-capture.ts`, `scripts/research-capture-assisted.ts`):** Controlled via `lib/research/capture-harness.ts`, `lib/research/assisted-capture.ts`, and `lib/research/adapters.ts`. Raw captures reside locally under gitignored paths (`.research-profiles/`, `evidence/**/raw/`) and `evidence/` remains strictly protected and unexposed.
