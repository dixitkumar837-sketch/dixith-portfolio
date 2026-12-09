# DIXITH — Local Development Guide

## 1. Prerequisites

- **Node.js:** v20+ recommended (`@types/node` `^20.17.0`; verified on Node `v24.21.0`)
- **npm:** Included with Node.js

---

## 2. Local Setup

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev
```

*(Note: `npm run build` followed by `npm run start` verifies production SSR, static generation, and Next.js image optimization on `http://localhost:3000`.)*

---

## 3. Actual `npm` Scripts (`package.json`)

| Script | Underlying Command | Purpose |
|---|---|---|
| `npm run dev` | `next dev` | Start local Next.js development server |
| `npm run build` | `next build` | Compile TypeScript, run Next ESLint, and build all 27 App Router pages/routes |
| `npm run start` | `next start` | Serve the compiled production build |
| `npm run lint` | `next lint` | Run Next.js ESLint checks |
| `npm run typecheck` | `tsc --noEmit` | Strict TypeScript type checking across project sources |
| `npm run search:index` | `npx tsx scripts/index-semantic.ts` | Build/update `data/derived/semantic-index.json` over `PUBLISHED` content (`--dry-run` or `--force`) |
| `npm run research:capture` | `npx tsx scripts/research-capture.ts` | Offline dry-run evidence capture CLI (`--help`, `--dry-run`, `--query`, `--system`) |
| `npm run research:capture:assisted` | `npx tsx scripts/research-capture-assisted.ts` | Assisted capture workflow CLI |

**Important:** `package.json` does **not** define an `npm test` script. Run tests directly via `npx tsx --test`.

---

## 4. Environment Variable Names

Reference only variable names; never commit secrets or print values in logs/reports.

| Variable Name | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public / Build (`lib/site-config.ts`) | Canonical origin used for metadata, sitemap, robots, and JSON-LD (defaults to `https://dixith.ai`) |
| `ASK_DIXITH_PROVIDER_API_KEY` | Server-only (`lib/ask-dixith/providers/openai-compatible.ts`) | Optional API key enabling LLM synthesis; when absent, Ask DIXITH runs in deterministic retrieval mode |
| `ASK_DIXITH_PROVIDER_BASE_URL` | Server-only (`lib/ask-dixith/providers/openai-compatible.ts`) | OpenAI-compatible endpoint base URL (defaults to `https://api.openai.com/v1`) |
| `ASK_DIXITH_MODEL` | Server-only (`lib/ask-dixith/providers/openai-compatible.ts`) | Model identifier for synthesis (defaults to `gpt-4o-mini`) |
| `EMBEDDING_PROVIDER` | Server-only (`lib/semantic/config.ts`) | Semantic embedding adapter selector (`none`, `mock`, `local`, `gemini`, `openai`, `cloudflare`) |
| `EMBEDDING_API_KEY` | Server-only (`lib/semantic/config.ts`) | Optional external embedding provider API key |
| `VECTOR_STORE` | Server-only (`lib/semantic/config.ts`) | Vector storage backend (`none`, `mock`, `memory`, `local`, `file`, `supabase`) |
| `VECTOR_STORE_URL` | Server-only (`lib/semantic/config.ts`) | Optional remote vector store URL |
| `VECTOR_STORE_KEY` | Server-only (`lib/semantic/config.ts`) | Optional remote vector store credential |

---

## 5. Image & Asset Management

- **Portrait Source Asset:** `public/images/dixith-kumar-portrait.jpg` (`768 × 1024`, 3:4 portrait aspect ratio).
- **Optimization Config (`next.config.mjs`):** `images: { formats: ['image/avif', 'image/webp'] }`.
- **Rendering Rules (`HeroSection.tsx` & `app/about/page.tsx`):**
  - Statically imported via `@/public/images/dixith-kumar-portrait.jpg` for intrinsic dimensions, `placeholder="blur"`, and `quality={90}` (preventing CLS).
  - Rendered inside `aspect-[3/4]` with `object-cover object-[50%_15%]` and `alt="Portrait of Dixith Kumar"`—never cropped circularly and never overlaid with text.
  - Omit `priority` / `fetchPriority="high"` / `loading="eager"` when paired with `placeholder="blur"` so Next.js 14 React Float SSR does not emit an unused `<link rel="preload" as="image">` tag in `<head>`.
