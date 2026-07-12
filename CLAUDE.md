# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A white-label Next.js 16 landing-page template for Indonesian property developers selling perumahan/cluster housing. It is a **productized template**: onboarding a new client means editing `config/content.config.ts` and dropping images into `public/clients/{slug}/` — no component code should change for a standard delivery. `prd.md` is the authoritative scope document; `README.md` documents the client-handoff workflow.

Static and accountless by design: no database, no auth, no CMS, no server actions. Leads are captured by opening a pre-filled WhatsApp deep link, not stored. Treat missing backend features as intentional (see "Out of Scope" in `README.md`) rather than gaps to fill.

## Commands

```bash
pnpm dev              # dev server on :3000
pnpm build            # production build
pnpm check            # Biome lint + format with autofix — run before committing
pnpm lint             # Biome check, no writes
pnpm test:e2e         # Playwright (auto-starts pnpm dev, reuses an existing one)
pnpm exec playwright test e2e/landing.spec.ts -g "route /kpr"   # single test by title
pnpm exec tsc --noEmit                                          # typecheck
```

Package manager is pnpm. Lint/format is Biome only — there is no ESLint or Prettier.

## Architecture

**`config/content.config.ts` is the single source of truth.** Every string, price, image path, nav link, WhatsApp template, and brand color for a given client lives here, validated by a Zod schema in the same file (typos fail fast at import). Components import `content` directly rather than taking content props. When adding a feature, the content it renders belongs in this config with a schema entry — never hardcoded in a component.

**Theming flows from config to CSS.** `content.colors` is a set of brand tokens. `components/site/ThemeVars.tsx` serializes them into CSS custom properties on `:root` (injected by `app/layout.tsx`), and `styles/globals.css` maps those variables into the Tailwind v4 theme via `@theme inline`. So `bg-primary` / `text-muted` / `font-display` resolve to per-client values at runtime. A rebrand is a config change; don't introduce raw hex values in components.

**Env is narrow and client-side only.** `lib/env.ts` (`@t3-oss/env-nextjs`) defines exactly three `NEXT_PUBLIC_*` vars: WhatsApp number, Maps embed URL, and site URL. The first two are re-exported through `content.contact` so components never read `process.env`. The `server: {}` block is deliberately empty. `SKIP_ENV_VALIDATION=1` bypasses validation for tooling.

**WhatsApp links go through `lib/whatsapp.ts`.** Every CTA builds its link with one of the `build*Message` / `build*Link` helpers, combining the number from config with a message template. Never hand-roll a `wa.me` URL or call `encodeURIComponent` at the call site.

**Routing.** App Router, 8 routes: `/`, `/tipe`, `/tipe/[slug]`, `/kpr`, `/galeri`, `/tentang`, `/kontak`, plus `not-found`. Unit detail pages are statically generated from `content.units.items` via `generateStaticParams`, with slugs derived by `lib/slug.ts:unitSlug` — so a unit's URL is a function of its name in config. SEO surfaces (`sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`, `JsonLd.tsx`) are all generated from the same config.

**Server-first components.** Only 10 files carry `"use client"` (the KPR calculator, gallery filter, lead form, and a few animation/nav wrappers). Sections in `components/sections/` are server components; when a section needs interactivity, split the interactive part into a sibling `*Client.tsx` (see `Gallery.tsx` → `GalleryClient.tsx`) rather than marking the whole section client.

**Icons are strings in config.** `components/ui/icon.tsx` maps a kebab-case `IconName` to a Lucide component. Config stores icon names as strings; adding a new icon means registering it in that map first.

`lib/kpr.ts` holds the annuity mortgage math as pure functions — keep it framework-free and client-safe.

## Conventions

- Path alias `@/*` maps to the repo root. TypeScript is strict; `noExplicitAny` is a Biome error.
- Biome: 2-space indent, 80-col line width, double quotes, semicolons, trailing commas, organize-imports on.
- Copy is Indonesian (`lang="id"`, `locale: "id_ID"`). Keep user-facing strings in Indonesian and in config.
- E2E tests in `e2e/` assert every route renders with zero console/page errors, so a runtime warning will fail the suite.
