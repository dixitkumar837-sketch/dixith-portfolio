# DIXITH — Ask DIXITH Architecture

**Public Route:** `/ask-dixith` (`app/ask-dixith/page.tsx`)<br>
**Server Action:** `askDixithAction` (`app/ask-dixith/actions.ts`)<br>
**Client UI:** `components/ask-dixith/` (`AskDixithShell`, `AskDixithInput`, `AskDixithAnswerPanel`, `AskDixithSources`, `AskDixithRelated`, `AskDixithState`)<br>
**Server Pipeline:** `lib/ask-dixith/` (`pipeline.ts`, `retrieval.ts`, `grounding.ts`, `claims.ts`, `providers/`)

---

## 1. End-to-End Execution Pipeline (`executeAskDixithPipeline` in `lib/ask-dixith/pipeline.ts`)

1. **Query Sanitization (`validateAskDixithQuery` in `lib/ask-dixith/retrieval.ts`):**
   - Strips HTML tags and control characters, trims whitespace, and enforces `ASK_DIXITH_MAX_QUERY_LENGTH`. Rejects empty/non-string queries before retrieval runs.
2. **Deterministic Intent Classification (`classifyIntent`):**
   - Regex-based offline classifier mapping queries to intents (`GUIDE_LOOKUP`, `RESEARCH_LOOKUP`, `EXPERIENCE_LOOKUP`, `COMPARISON`, `ARCHITECTURE_EXPLANATION`, etc.) without calling an LLM.
3. **Retrieval Error Boundary (`pipeline.ts` lines 74–113):**
   - Wraps `retrieveKnowledge({ text: queryText, retrievalMode }, options)` in a `try/catch`.
   - On exception: returns a structured `AskDixithAnswer` with `answerStatus: "RETRIEVAL_ERROR"`, empty `sources`/`retrievedEntityIds`/`selectedEntityIds`, `modelProvider: null`, `quarantinedEvidenceExcluded: false`, generic limitation notes (no raw error messages, stack traces, or filesystem paths), and **never** invokes the LLM provider.
4. **Published-Only Retrieval (`retrieveKnowledge`):**
   - Supports `HYBRID` (default), `KEYWORD` (lexical search via `lib/search.ts`), and `SEMANTIC` (cosine similarity against `data/derived/semantic-index.json` via `lib/semantic/`).
   - `HYBRID` mode delegates to `hybridSearch` (`lib/search/hybrid.ts`), which blends lexical and semantic rankings via Reciprocal Rank Fusion (`RRF_DEFAULT_K = 60`) and gracefully falls back to lexical results if the local vector index is missing/malformed.
   - `SEMANTIC` mode fails closed (throws on malformed/missing vector store) and is caught by the pipeline `RETRIEVAL_ERROR` boundary.
   - Filters strictly by `isIndexable(entity.status)` (`status === "PUBLISHED"`).
5. **Public Graph Expansion & Context Budgeting:**
   - Expands related nodes via `getRelatedContent(..., { publicOnly: true })` and enforces an `8,000`-character context budget (`ASK_DIXITH_DEFAULT_CONTEXT_BUDGET`).
6. **Provider Gating (`NO_RELEVANT_CONTENT` / `INSUFFICIENT_EVIDENCE`):**
   - If `answerStatus` resolves to `NO_RELEVANT_CONTENT` or `INSUFFICIENT_EVIDENCE`, LLM synthesis is skipped cleanly and a deterministic status response is returned.
7. **Provider Execution & Fallback (`OpenAiCompatibleProvider` / `MockGroundedProvider`):**
   - `OpenAiCompatibleProvider` reads `ASK_DIXITH_PROVIDER_API_KEY`, `ASK_DIXITH_PROVIDER_BASE_URL` (default `https://api.openai.com/v1`), and `ASK_DIXITH_MODEL` (default `gpt-4o-mini`) with a `25000ms` abort timeout and `response_format: { type: "json_object" }`.
   - When unconfigured (`isAvailable() === false`), on timeout, rate-limit, HTTP error, or validation failure, Ask DIXITH fails closed to deterministic retrieved-context synthesis with `modelProvider: null` and explicit limitation metadata.
8. **Post-Generation Validation (`validateProviderAnswer` in `lib/ask-dixith/grounding.ts`):**
   - Rejects malformed non-JSON or empty answers.
   - Rejects citations to unretrieved or unpublished entity IDs (`UNPUBLISHED_ENTITY_IDS`: `EXP-001`, `EXP-012`–`EXP-014`, `GUI-001`–`GUI-002`, `INS-001`–`INS-003`).
   - Rejects outputs containing Windows filesystem paths, `file:///` URIs, credential/API-key/bearer-token patterns, or 64-character SHA-256 evidence hashes.
9. **Deterministic Claim-Level Support (`evaluateClaimSupport` in `lib/ask-dixith/claims.ts`):**
   - Splits answers into sentences, filters non-substantive transitional openings, extracts inline citations and keywords (`extractKeywords`), and classifies claims (`SUPPORTED`, `PARTIALLY_SUPPORTED`, `UNSUPPORTED`, `UNCITED`) to produce `overallSupportState` (`SUPPORTED`, `MIXED`, `UNSUPPORTED`, etc.) with descriptive phrasing rather than probabilistic truth scores.

---

## 2. Invariants & Restrictions

- Published DIXITH content (`status === "PUBLISHED"`) is the sole public knowledge boundary.
- Server credentials and provider errors are isolated in server actions and never serialized to client components.
- `evidence/` is completely isolated from retrieval, indexing, and grounding XML formatting (`formatGroundedContextXml` strips paths and 64-char hashes).
