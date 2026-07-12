# Cluster Perumahan/Cluster Landing Page Template

A production, deployable Next.js landing-page template for property developers
selling perumahan/cluster housing projects. Built by Vorca Studio as a
productized "Template + Setup" offer (see `prd.md`). The UI is a faithful,
production-grade rebuild of the approved static mockup in `mockup/`.

## Tech Stack

- **Next.js 16** (App Router, Server Components, static prerender)
- **TypeScript** — strict mode
- **Tailwind CSS v4** + **shadcn/ui** primitives (in `components/ui/`), themed
  entirely through CSS variables driven by `content.config.ts`
- **Zod** — validation (lead form + content schema + env)
- **React Hook Form** + `@hookform/resolvers` — lead capture form
- **@t3-oss/env-nextjs** — env validation (`NEXT_PUBLIC_WHATSAPP_NUMBER`,
  `NEXT_PUBLIC_MAPS_EMBED_URL`)
- **Biome** — lint + format (no ESLint/Prettier)
- **Lucide** — icons
- **pnpm** — package manager
- **Vercel** — deploy target

No database, no auth, no CMS: this is a static, accountless marketing page
(see "Out of Scope" below).

## Run locally

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Other scripts:

```bash
pnpm build        # production build
pnpm start        # serve production build
pnpm check        # Biome lint + format (with --write autofix)
pnpm lint         # Biome check (no write)
pnpm format       # Biome format --write
pnpm test:e2e     # Playwright smoke + flow tests (needs `pnpm dev` or it starts its own)
```

Copy `.env.example` to `.env.local` and set the client-specific values:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890          # intl format, digits only
NEXT_PUBLIC_MAPS_EMBED_URL=https://www.google.com/maps?q=...&output=embed
NEXT_PUBLIC_SITE_URL=https://your-domain.com       # absolute prod URL (canonical, sitemap, robots, OG)
```

## Customizing for a new client

**Edit only `config/content.config.ts`** (and drop image assets into
`public/clients/{slug}/`). No component code is touched for a standard
delivery. The file is validated by a Zod schema at startup, so typos fail fast.

Key fields to edit per client:

| Field | What it controls |
|---|---|
| `developer` | Name, short name, logo text, legal entity |
| `colors` | Brand color tokens (primary, accent, neutrals). Drives the **entire** theme via CSS variables — rebranding is a config change, not a redesign |
| `project` | Project name, short name, location label, address |
| `hero` | Badge, headline, description, CTAs, legal badges, stat band |
| `location` | Section copy + nearby-landmark list + map caption |
| `units` | Unit-type cards (name, rooms, areas, price, image, `available`/`soldout`) |
| `kpr` | Calculator defaults (harga, DP %, tenor, annual rate) |
| `gallery` | Filter tabs + image list (Unsplash ids or your own asset paths) |
| `amenities` | Facility icon grid |
| `testimonials` | Testimonial cards, track record, bank partners |
| `cta` | Closing conversion section copy |
| `trustMarquee` | Scrolling trust strip |
| `footer` | About, nav, contact, socials |
| `contact` | WhatsApp number + Maps embed URL (sourced from env), phone, email |
| `whatsapp` | Pre-filled message templates (`{short}`/`{name}` placeholders) |

WhatsApp number and Maps embed URL live in **env**, not the file body, and are
surfaced through `contact` so components import them from this one config
object — nothing is hardcoded in a component.

## Project structure

```
app/                     # layout.tsx, page.tsx (composes all sections)
components/
  ui/                    # shadcn-style primitives (button, card, input, select, dialog, form, icon)
  site/                  # Nav, Footer, FloatingWhatsApp, ScrollProgress, Reveal, CountUp, ThemeVars
  sections/              # the 8 PRD sections + TrustMarquee
config/content.config.ts # per-client single source of truth (Zod-validated)
lib/
  whatsapp.ts            # wa.me deep-link builders
  env.ts                 # @t3-oss/env-nextjs schema
  kpr.ts                 # annuity KPR math (pure, client-safe)
  utils.ts               # cn() helper
styles/globals.css       # Tailwind theme tokens + design system
biome.json
public/clients/{slug}/   # per-client images
```

## Out of Scope (NOT built — reserved for a future v2)

These are explicitly excluded per the PRD. A future dev should **not** be
surprised they are missing:

- **CMS / admin panel** — content is edited in `content.config.ts` by Vorca,
  not by the client. (PRD §1.3, §4)
- **Lead database / CRM storage** — the lead form opens a WhatsApp deep link;
  no lead is stored server-side. (PRD §3 Section 8)
- **Auth / accounts (Better Auth)** — no login anywhere. (PRD §5)
- **Database / ORM (Drizzle + Neon)** — no backend; reserved for v2 lead
  storage. (PRD §5)
- **Server actions (next-safe-action)** — the form is client-side only. (PRD §5)
- **Video hero, custom map pins, live stock counters, real bank-rate
  integration, 3D tours** — all PRD §3 "Out of Scope" items.

When v2 adds lead storage, these become the designated fallback stack.
