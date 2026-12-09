# DIXITH — Design System

DIXITH implements an **Apple + Research Lab + Executive Briefing** design system configured in `tailwind.config.ts` and `app/globals.css`, hardened during Phase B across contrast, keyboard navigation, responsive breakpoints, and SVG/image geometry.

---

## 1. Color Tokens (`tailwind.config.ts` → `theme.extend.colors.brand`)

| Token | Hex | Role |
|---|---|---|
| `brand-bg` | `#050816` | Primary dark canvas (`html` / `body`) |
| `brand-bg-secondary` | `#0B1120` | Banded section & drawer backgrounds |
| `brand-surface` | `#0F172A` | Primary card, input, and briefing surfaces |
| `brand-surface-hover` | `#111C32` | Interactive hover/raised card state |
| `brand-border` | `#1E293B` | Hairline container & card borders |
| `brand-border-subtle` | `#172033` | Internal row and metadata dividers |
| `brand-accent` | `#2563EB` | Electric Blue primary fill, border highlight, graph dot |
| `brand-accent-hover` | `#3B82F6` | Hover state for primary interactive fills |
| `brand-accent-active` | `#1D4ED8` | Active pressed button state |
| `brand-accent-text` | `#3B82F6` | WCAG AA accessible small accent labels & links (`~5.01:1` on `#0F172A`) |
| `brand-accent-light` | `#60A5FA` | Light blue hover text & secondary highlights |
| `brand-text-primary` | `#F8FAFC` | Primary headings & emphasized copy |
| `brand-text-secondary` | `#CBD5E1` | Body prose & descriptions |
| `brand-text-muted` | `#94A3B8` | Metadata, eyebrows, captions, and secondary list markers |
| `brand-disabled` | `#64748B` | Disabled/inactive controls |
| `brand-success` | `#22C55E` | Active/verified status indicators |
| `brand-warning` | `#F59E0B` | Partial support / warning states |
| `brand-error` | `#EF4444` | Error / unsupported states |

### Token Hygiene (Phase B Remediation)
- Only tokens declared in `tailwind.config.ts` are permitted. Phase B eliminated undefined classes (`bg-brand-surface-raised`, `hover:bg-brand-surface-raised`, `bg-brand-border-highlight`, and `shadow-xs`) across `AboutSection.tsx`, `CaseStudiesSection.tsx`, `app/about/page.tsx`, `app/professional-experience/page.tsx`, and `app/search/page.tsx`.

---

## 2. Typography (`app/layout.tsx` via `next/font/google`)

All fonts load with `display: "swap"` and CSS variables injected onto `<html>`:

| Family | Token | CSS Variable | Usage |
|---|---|---|---|
| **Space Grotesk** | `font-display` | `--font-space-grotesk` | Hero `h1` (`38px` mobile → `76px` desktop), section `h2` (`32px–44px`), card `h3` |
| **Inter** | `font-sans` | `--font-inter` | Body copy (`14px–20px`), button labels, prose (`antialiased`) |
| **JetBrains Mono** | `font-mono` | `--font-jetbrains-mono` | Technical eyebrows (`11px–12px`, wide tracking), IDs, SVG node labels, footer metadata |

---

## 3. Layout, Responsive Breakpoints & Anchor Ergonomics

- **Container (`components/ui/Container.tsx`):** `w-full max-w-[1280px] mx-auto px-[20px] md:px-[32px]`
- **Section Rhythm:** Generous vertical padding (`py-[80px]` to `py-[128px]`).
- **Fixed-Header Anchor Clearance (Phase B):** All anchored homepage sections (`#research`, `#search-lab`, `#search-universe`, `#experience`, `#insights`, `#about`, `#connect`) apply `scroll-mt-[84px] md:scroll-mt-[96px]` so fixed header navigation never clips section headings.
- **Navigation Breakpoint (`Navbar.tsx`):** Full horizontal desktop navigation activates at `lg:` (`1024px`) rather than `md:` (`768px`), ensuring tablet viewports (`768px–1023px`) receive the collapsible drawer (`headerHeight: 80px`) with zero horizontal overflow or link wrapping.
- **Responsive Visualization & Portrait Framing:**
  - `AISearchUniverseGraph.tsx` renders an interactive `1000 × 420` SVG (`preserveAspectRatio="xMidYMid meet"`, `gradientUnits="userSpaceOnUse"`) on `sm+` viewports, switches cleanly to a 5-stage vertical card flow below `sm`, and exposes an `sr-only` ordered pipeline breakdown.
  - `public/images/dixith-kumar-portrait.jpg` (`768 × 1024`) uses static Next.js `Image` imports (`aspect-[3/4]`, `object-cover object-[50%_15%]`, `placeholder="blur"`, `quality={90}`) without `<link rel="preload">` emission (`preloadLinks: 0`).
- **Verified Viewports (`reports/phase-b-portfolio-quality-report.md`):** Zero horizontal overflow (`overflowX: false`) verified across `1440×900`, `1366×768`, `768×1024`, `390×844`, and `360×800`.
- **Border Radii (`tailwind.config.ts`):** `sm`: `6px`, `md`: `10px`, `interactive`: `12px`, `lg`: `16px`, `pill`: `999px`.

---

## 4. Reusable UI Primitives (`components/ui/`)

| Component | Variants / Props | Usage |
|---|---|---|
| `Container` | `as?: ElementType`, `className` | Standardized 1280px page wrapper |
| `SectionHeader` | `eyebrow`, `title`, `description`, `align` (`left` / `center`) | Consistent section title + `font-mono` eyebrow (`text-brand-accent-text`) |
| `Button` | `variant` (`primary`, `secondary`, `tertiary`), `size` (`sm`, `md`, `lg`), `href`, `icon`, `iconPosition` | Polymorphic Next `<Link>` or `<button>` with subtle icon shift |
| `Badge` | `variant` (`default`, `active`, `outline`, `success`), `size` (`sm`, `md`) | Entity IDs (`PE-001`, `EXP-001`), category tags, status badges |

---

## 5. Accessibility & Motion Standards (WCAG 2.2 AA)

- **Small-Text Accent Contrast:** `10px–13px` informational labels and interactive links use `text-brand-accent-text` (`#3B82F6`, `~5.01:1` on `#0F172A`) rather than `#2563EB` (`3.57:1`).
- **Focus Visibility:** All interactive links, cards, and buttons define explicit focus rings (`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent` or `focus-visible:ring-2 focus-visible:ring-brand-accent`). `AISearchUniverseGraph` nodes support `tabIndex={0}` and `role="button"`.
- **Keyboard & Drawer Semantics (`Navbar.tsx`):** Implements `aria-current="page"` via `usePathname()`, `aria-expanded`, `aria-controls="mobile-navigation-drawer"`, and `Escape` key closing with focus return to the drawer trigger.
- **Skip Link (`app/layout.tsx`):** Provides `.skip-to-content` jumping directly to `#main-content`.
- **Reduced Motion (`app/globals.css`):** Global `@media (prefers-reduced-motion: reduce)` rule sets `animation-duration` and `transition-duration` to `0.01ms !important` and `scroll-behavior: auto !important`; `AISearchUniverseGraph.tsx` also subscribes to `matchMedia("(prefers-reduced-motion: reduce)")` to disable pointer parallax. Status dots use restrained `animate-pulse` rather than `animate-ping`.
