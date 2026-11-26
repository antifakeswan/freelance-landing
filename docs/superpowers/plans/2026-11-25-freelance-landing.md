# Freelance Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development (recommended) or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page freelance landing (HTML/CSS/JS, Vite + vanilla TS) that converts visitors to Telegram/Contact form, with RU/EN i18n, multi-currency display, and portfolio showcase.

**Architecture:** Static site, mobile-first, progressive enhancement. All content in HTML (SEO/no-JS fallback), JS only for: theme-aware particles, scroll-reveal animations, i18n switching, currency formatting, form submit. No frameworks.

**Tech Stack:** Vite 5, TypeScript, PostCSS (CSS Modules + CSS Variables), IntersectionObserver + RAF for animations, FormSubmit.co for form endpoint (placeholder).

**Spec:** `docs/superpowers/specs/2026-11-25-freelance-landing-design.md`

## Global Constraints

- Output: `dist/` < 100 KB gzip (no framework bundles)
- LCP < 1.5s, CLS < 0.05, TBT < 100ms on 3G/mobile
- WCAG AA contrast (7:1 for text), `prefers-reduced-motion` respected
- RU/EN i18n via JSON, no reload; currency display via `Intl.NumberFormat`
- All CTA use single accent `#eab308` (yellow-500), focus-visible ring same color
- Fonts: Inter Variable (UI), JetBrains Mono (code) — preload, `font-display: swap`
- Deploy target: GitHub Pages / Netlify / Vercel (static `dist/`)

## Review Focus

| Input / Condition | Expected Behavior | Pinned to Task |
|-------------------|-------------------|----------------|
| JS disabled / blocked | All content readable, form works (native submit), no layout shift | Task 2, 6 |
| `prefers-reduced-motion: reduce` | Particles paused, scroll-reveal instant, no parallax | Task 5 |
| Viewport 320px–1920px | No horizontal scroll, touch targets ≥ 44×44px, text clamp scales | Task 3, 4 |
| RU ↔ EN switch | All text updates instantly, URL hash `#lang=ru|en` persists | Task 7 |
| Form submit (network fail / success) | Toast shows state, button disabled during submit, no page reload | Task 6 |

---

### Task 1: Scaffold + Config

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `postcss.config.js`
- Create: `.gitignore`, `.editorconfig`, `README.md`
- Create: `src/main.ts`, `src/style.css` (CSS variables + reset)
- Create: `index.html` (shell with preload links, meta, Open Graph)

**Interfaces:**
- Produces: Vite dev server (`npm run dev`), build (`npm run build` → `dist/`)

- [ ] **Step 1: Write `package.json` with scripts**  
  `dev`, `build`, `preview`, `lint` (eslint + stylelint)

- [ ] **Step 2: Configure `tsconfig.json` (strict, ES2022, DOM, moduleResolution bundler)**

- [ ] **Step 3: Configure `vite.config.ts`**  
  - `base: './'` (GitHub Pages compatible)  
  - `build: { minify: 'esbuild', cssCodeSplit: true, rollupOptions: { output: { manualChunks: undefined }}}`  
  - `@` alias → `src`

- [ ] **Step 4: `postcss.config.js`** — `postcss-nested`, `autoprefixer`, `cssnano` (prod)

- [ ] **Step 5: `src/style.css` — CSS Variables (palette, spacing, type scale)**  
  ```css
  :root {
    --bg: #fafafa; --bg-elev: #fff; --text: #0f172a; --text-muted: #475569;
    --accent: #eab308; --accent-hover: #fde047; --accent-focus: #eab308;
    --success: #22c55e; --border: rgba(15,23,42,0.06);
    --radius: 12px; --shadow: 0 4px 24px rgba(15,23,42,0.08);
    --space-1: clamp(0.25rem, 0.5vw, 0.5rem); --space-2: clamp(0.5rem, 1vw, 1rem);
    --space-3: clamp(1rem, 2vw, 2rem); --space-4: clamp(2rem, 4vw, 4rem);
    --fs-step--2: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
    --fs-step-0: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
    --fs-step-1: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);
    --fs-step-2: clamp(1.5rem, 1.3rem + 1vw, 2rem);
    --fs-step-3: clamp(2rem, 1.6rem + 2vw, 3rem);
    --fs-step-4: clamp(3rem, 2.2rem + 4vw, 5rem);
  }
  @media (prefers-color-scheme: dark) { /* optional dark mode later */ }
  ```

- [ ] **Step 6: `index.html` — semantic shell**  
  - `<html lang="ru">`, preload Inter + JetBrains Mono WOFF2  
  - `<meta name="viewport" content="width=device-width, initial-scale=1">`  
  - Open Graph + Twitter cards + JSON-LD Person schema  
  - `<main id="app">` — content injected by TS (or static HTML for no-JS)

- [ ] **Step 7: Run `npm install && npm run dev` — verify dev server loads**

- [ ] **Step 8: Commit**

---

### Task 2: Content Layer (HTML + i18n Data)

**Files:**
- Create: `src/locales/ru.json`, `src/locales/en.json`
- Create: `src/content/sections.ts` (section order, IDs, aria labels)
- Create: `src/i18n.ts` (loader, `t(key)`, language switcher)
- Modify: `index.html` → add static fallback content (no-JS readable)

**Interfaces:**
- Consumes: `src/style.css` (variables)
- Produces: `i18n.setLang(lang)`, `t(key: string): string`, `langChange` event

- [ ] **Step 1: `ru.json` / `en.json` — full copy**  
  Keys: `hero.title`, `hero.subtitle`, `hero.ctaPrimary`, `hero.ctaSecondary`, `services.*`, `portfolio.*`, `process.*`, `stack.*`, `testimonials.*`, `faq.*`, `contact.*`, `footer.*`

- [ ] **Step 2: `src/i18n.ts`**  
  - `loadLang(lang): Promise<Record<string,string>>` (dynamic import)  
  - `setLang(lang): void` — updates `document.documentElement.lang`, fires `CustomEvent('langchange')`, persists `#lang=` in hash  
  - `t(key): string` — dot-notation lookup with fallback to key

- [ ] **Step 3: `src/content/sections.ts`** — array of `{id, ariaLabel, renderFn}` for scroll observer

- [ ] **Step 4: Static HTML fallback in `index.html`** (RU default) — all sections rendered, forms work natively

- [ ] **Step 5: Test — open `index.html` directly (file://) — content visible, form submits to FormSubmit**

- [ ] **Step 6: Commit**

---

### Task 3: Hero Section

**Files:**
- Create: `src/components/Hero.ts`, `src/components/Hero.css`
- Modify: `src/main.ts` → import & mount Hero

**Interfaces:**
- Consumes: `t()`, CSS variables, `prefers-reduced-motion`
- Produces: Mounted `<section id="hero">` with canvas background

- [ ] **Step 1: Write failing test** — `Hero.render()` returns element with correct structure (H1, 3 pillars, 2 CTAs)

- [ ] **Step 2: `Hero.ts` — render function**  
  - Canvas particles: 60fps `requestAnimationFrame`, 80 particles, velocity ±0.3px, connection lines < 120px  
  - Respects `matchMedia('(prefers-reduced-motion: reduce)').matches` → pause animation  
  - IntersectionObserver: when hero exits viewport → pause canvas (performance)

- [ ] **Step 3: `Hero.css`** — layout: `min-height: 100vh`, `display: grid`, `place-items: center`, `text-align: center`  
  - H1: `var(--fs-step-4)`, `font-weight: 700`, `line-height: 1.1`  
  - Pillars: `grid-template-columns: repeat(3, 1fr)`, gap `var(--space-3)`  
  - CTAs: `.btn-primary` (bg `var(--accent)`, color `#0f172a`), `.btn-ghost` (border `var(--accent)`, color `var(--accent)`)  
  - Focus-visible: `outline: 3px solid var(--accent-focus)`, `outline-offset: 3px`

- [ ] **Step 4: Mount in `main.ts`** — `document.getElementById('hero')?.replaceWith(Hero.render())`

- [ ] **Step 5: Visual check — `npm run dev`, verify hero, particles, CTAs, reduced-motion**

- [ ] **Step 6: Commit**

---

### Task 4: Services + Portfolio + Process Sections

**Files:**
- Create: `src/components/Services.ts`, `src/components/Services.css`
- Create: `src/components/Portfolio.ts`, `src/components/Portfolio.css`
- Create: `src/components/Process.ts`, `src/components/Process.css`
- Create: `src/data/portfolio.ts` (6 fake cases: 3 biz + 3 tech)
- Create: `src/components/Modal.ts` (portfolio detail modal)
- Modify: `src/main.ts` → mount all

**Interfaces:**
- Consumes: `t()`, `portfolioData`, CSS variables
- Produces: Rendered sections with scroll-reveal

- [ ] **Step 1: `portfolio.ts` — 6 cases**  
  Each: `id`, `title`, `category` ('business'|'tech'), `stack[]`, `metric` (string), `description`, `image` (SVG placeholder name)

- [ ] **Step 2: `Services.ts` — 6 cards grid**  
  Icons: inline SVG (globe, bot, brain, code, sparkles, shield)  
  Hover: `transform: translateY(-4px)`, `box-shadow: 0 12px 32px rgba(234,179,8,0.15)`

- [ ] **Step 3: `Portfolio.ts` — Masonry grid (CSS columns)**  
  Card: image (aspect-ratio 16/10), title, stack tags, metric  
  Click → `Modal.open(caseData)` (focus trap, ESC close, click backdrop close)

- [ ] **Step 4: `Process.ts` — 4-step timeline**  
  SVG line connecting steps, numbered circles, step cards alternating left/right on desktop

- [ ] **Step 5: Scroll-reveal utility** (`src/utils/reveal.ts`)  
  `observe(el, {threshold: 0.1, rootMargin: '0px 0px -50px 0px'})` → adds `.is-visible`  
  CSS: `.reveal { opacity: 0; transform: translateY(20px); transition: 0.6s ease-out } .reveal.is-visible { opacity: 1; transform: none }`

- [ ] **Step 6: Apply `.reveal` to all section children in mount functions**

- [ ] **Step 7: Visual check — all sections render, hover/focus states, modal works, scroll-reveal triggers**

- [ ] **Step 8: Commit**

---

### Task 5: Stack + Testimonials + FAQ

**Files:**
- Create: `src/components/Stack.ts`, `src/components/Stack.css`
- Create: `src/components/Testimonials.ts`, `src/components/Testimonials.css`
- Create: `src/components/FAQ.ts`, `src/components/FAQ.css`
- Create: `src/data/stack.ts` (logos: HTML, CSS, JS, TS, Python, FastAPI, React, Node, Tailwind, SQLite, PostgreSQL, Docker, Git, GitHub, Telegram, Discord, Figma)
- Create: `src/data/testimonials.ts` (3 fake: name, role, avatar SVG, text)
- Modify: `src/main.ts` → mount

**Interfaces:**
- Consumes: `t()`, data arrays, CSS variables
- Produces: Rendered sections

- [ ] **Step 1: `Stack.ts` — logo cloud**  
  Grayscale SVG → `filter: grayscale(1) opacity(0.6)` → hover: `grayscale(0) opacity(1) transform: scale(1.1)`

- [ ] **Step 2: `Testimonials.ts` — carousel**  
  3 cards, swipe on touch, dots navigation, auto-pause on hover/focus  
  Card: avatar (SVG), name, role, quote, stars (SVG)

- [ ] **Step 3: `FAQ.ts` — `<details>` accordion**  
  6 items, animated `max-height` transition (CSS only, no JS)  
  `details[open] summary::after { transform: rotate(180deg) }`

- [ ] **Step 4: Visual check — all render, interactions work, no layout shift**

- [ ] **Step 5: Commit**

---

### Task 6: Contact Form + Footer

**Files:**
- Create: `src/components/Contact.ts`, `src/components/Contact.css`
- Create: `src/components/Footer.ts`, `src/components/Footer.css`
- Create: `src/utils/toast.ts` (non-blocking notifications)
- Create: `src/utils/form.ts` (validation, submit)
- Modify: `src/main.ts` → mount

**Interfaces:**
- Consumes: `t()`, `i18n` events, FormSubmit endpoint (env var)
- Produces: Working form with toast feedback, sticky on mobile

- [ ] **Step 1: `form.ts` — validation**  
  Required: name, contact (tel/email/telegram — at least one), project  
  Optional: budget (select: `<50k`, `50-100k`, `100-200k`, `200k+`, `крипто`)  
  Returns `{valid: boolean, data: FormData, errors: string[]}`

- [ ] **Step 2: `Contact.ts` — render form**  
  Sticky on mobile: `position: sticky; bottom: 0; z-index: 100` with backdrop blur  
  Submit button: loading state (spinner), disabled during submit

- [ ] **Step 3: `toast.ts` — `show(message, type: 'success'|'error'|'info')`**  
  Top-right, auto-dismiss 4s, stackable, accessible (role=status)

- [ ] **Step 4: Form submit → `fetch` to FormSubmit.co** (or `/api/contact` later)  
  Success → toast + reset form; Error → toast + keep data

- [ ] **Step 5: `Footer.ts` — lang switch (RU/EN), currency display (₸/$/₽/₿), social links**  
  Lang switch: buttons with `aria-pressed`, updates hash `#lang=`  
  Currency: read-only display, formatted via `Intl.NumberFormat` from static rates JSON

- [ ] **Step 6: Test — submit form (dev), verify toast, verify lang switch persists on reload**

- [ ] **Step 7: Commit**

---

### Task 7: Polish, Performance, Build Verification

**Files:**
- Modify: `vite.config.ts` (production opts), `src/main.ts` (lazy-load non-critical)
- Create: `src/utils/perf.ts` (LCP/CLS/FID reporting to console in dev)
- Create: `public/robots.txt`, `public/sitemap.xml` (generated at build)

**Interfaces:**
- Consumes: all previous tasks
- Produces: Production-ready `dist/`

- [ ] **Step 1: `vite.config.ts` — prod optimizations**  
  `build: { cssMinify: true, modulePreload: { polyfill: false }, reportCompressedSize: true, chunkSizeWarningLimit: 50 }`

- [ ] **Step 2: Font subsetting** — `glyphhanger` subset Inter (latin+cyrillic) → WOFF2, preload in HTML

- [ ] **Step 3: `perf.ts` — `PerformanceObserver` for LCP/CLS, log to console in dev**

- [ ] **Step 4: `npm run build` → verify `dist/` size < 100 KB gzip**

- [ ] **Step 5: Lighthouse CI (local) — Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95**

- [ ] **Step 6: Test on 3G throttle (DevTools) — LCP < 1.5s**

- [ ] **Step 7: Cross-browser: Chrome, Firefox, Safari (via viewport sim) — no layout breaks**

- [ ] **Step 8: Commit + tag `v1.0.0-landing`**

---

### Task 8: Deploy Config + Docs

**Files:**
- Create: `.github/workflows/deploy.yml` (GitHub Pages) OR `netlify.toml` / `vercel.json`
- Modify: `README.md` — dev/build/deploy instructions, env vars (FORMSUBMIT_URL)
- Create: `CHANGELOG.md` (initial entry)

**Interfaces:**
- Consumes: `dist/` from Task 7
- Produces: Live URL

- [ ] **Step 1: Choose deploy target (user decision) — add config file**

- [ ] **Step 2: Push to main → verify deploy works**

- [ ] **Step 3: Smoke test live URL — all sections, form, i18n, particles**

- [ ] **Step 4: Final commit**

---