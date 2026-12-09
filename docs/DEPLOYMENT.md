# Deployment Guide

This guide covers the repository's build configuration, latest production build verification, environment variables, Git baseline, and pre-release checks.

## 1. Repository & Branch Baseline

- **Remote (`origin`):** `https://github.com/dixitkumar837-sketch/dixith-portfolio.git`
- **Primary Branch:** `main`
- **Last Committed HEAD:** `3397f011a09bb9270bfb25691b2df388c8830f12`
- **Working Tree Note:** Portrait integration, `AISearchUniverseGraph.tsx` SVG fixes, Phase A regression tests (`tests/regression/answer-generation.test.ts`), Phase B quality/UX/SEO/a11y polish, documentation files (`docs/`, `reports/`), and `docs/pdf/` reside in the local working tree and have not yet been staged, committed, or pushed.

---

## 2. Runtime & Build Configuration

Configured in `package.json` and `next.config.mjs`:

- **Framework:** Next.js `^14.2.15` (`14.2.35` resolved in build), React `^18.3.1`
- **Strict Mode & Minification:** `reactStrictMode: true`, `swcMinify: true`
- **Server External Packages:**
  ```js
  experimental: {
    serverComponentsExternalPackages: ['@huggingface/transformers', 'onnxruntime-node']
  }
  ```
  Required so local `Xenova/all-MiniLM-L6-v2` inference bindings remain external to the webpack bundle.
- **Image Optimization:** `images.formats: ['image/avif', 'image/webp']`
- **Legacy Route Redirects:** `5` permanent (`308`) redirects configured in `next.config.mjs` from `/case-studies/*` to `/professional-experience/*`.
- **Production Domain Fallback:** `https://dixith.ai` is used as the metadata/canonical fallback when `NEXT_PUBLIC_SITE_URL` is unset.

---

## 3. Latest Build Verification (`npm run build` on 2026-12-09)

Executed `npm run build` (`Next.js 14.2.35`) cleanly with **exit code `0`** and **`27/27` generated pages**:

| Route Group / Path | Rendering | Size | First Load JS |
| --- | --- | --- | --- |
| Shared baseline (`_app` chunks) | — | — | `87.3 kB` |
| `/` | Static (`○`) | `3.94 kB` | `112 kB` |
| `/about` | Static (`○`) | `669 B` | `102 kB` |
| `/ask-dixith` | Dynamic (`ƒ`) | `5.78 kB` | `109 kB` |
| `/search` | Dynamic (`ƒ`) | `205 B` | `96.2 kB` |
| `/ai-search-lab`, `/research`, `/articles`, `/guides`, `/professional-experience` & `[slug]` SSG routes | Static (`○`) / SSG (`●`) | `205 B` | `96.2 kB` |
| `/_not-found` | Static (`○`) | `138 B` | `87.5 kB` |
| `/llms.txt`, `/robots.txt`, `/sitemap.xml` | Static (`○`) | `0 B` | `0 B` |

*(Note: `npm run lint` passes with `exit code 0` via `.eslintrc.json`, `eslint@^8.57.1`, and `eslint-config-next@^14.2.35`, surfacing pre-existing unused-var / `any` items as non-blocking warnings.)*

---

## 4. Environment Variables (Names Only)

Configure the following environment variables in Vercel (or `.env.local` for local verification) as needed. **Never commit `.env*` files or print secret values.**

| Variable Name | Subsystem | Notes / Default Behavior |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Metadata / Canonical URLs | Falls back to `https://dixith.ai` when unset |
| `ASK_DIXITH_PROVIDER_API_KEY` | Ask DIXITH LLM Provider | API key for `OpenAiCompatibleProvider` (unset → deterministic fallback) |
| `ASK_DIXITH_PROVIDER_BASE_URL` | Ask DIXITH LLM Provider | Defaults to `https://api.openai.com/v1` |
| `ASK_DIXITH_MODEL` | Ask DIXITH LLM Provider | Defaults to `gpt-4o-mini` |
| `EMBEDDING_PROVIDER` | Semantic Search | Defaults to `none` (`mock`, `local`) |
| `EMBEDDING_API_KEY` | Semantic Search | Optional server-only credential (no active cloud embed adapter) |
| `VECTOR_STORE` | Semantic Search | Defaults to `none` (`mock`, `memory`, `local`, `file`) |
| `VECTOR_STORE_URL` | Semantic Search | Optional remote vector store URL (no active `supabase` adapter) |
| `VECTOR_STORE_KEY` | Semantic Search | Optional remote vector store credential |

---

## 5. Semantic Index Generation

Ask DIXITH and hybrid search use `data/derived/semantic-index.json` (384-dimensional vectors generated with `Xenova/all-MiniLM-L6-v2`).

Before deploying content or canonical data changes, regenerate and inspect the derived index:

```bash
npm run search:index -- --dry-run --verbose
npm run search:index -- --force
```

---

## 6. Pre-Release Verification Checklist

Run all checks locally before pushing to `main` or triggering a Vercel deployment:

1. **ESLint:** `npm run lint` (verified exit `0`, `0` errors)
2. **TypeScript:** `npm run typecheck` (verified exit `0`)
3. **Regression Suites:**
   ```bash
   npx tsx --test tests/regression/retrieval-fallback.test.ts tests/regression/answer-generation.test.ts
   ```
   (verified `68/68` passing across `19` suites)
3. **Production Build:** `npm run build` (verified exit `0` across `27/27` routes)
4. **Git Hygiene:**
   - Run `git diff --check` (verified exit `0`, zero whitespace errors/conflict markers).
   - Run `git status --short --branch` and confirm `evidence/` and `.env*` files remain untracked/unmodified.
5. **Live Deployment Verification:** Once deployed to Vercel, verify `/`, `/about`, `/ask-dixith`, `/ai-search-lab`, `/professional-experience`, and `/case-studies/*` redirects against the deployed URL (live Vercel deployment state after `3397f01` is outside local workspace verification).
