# PRD: Landing Page Template — Developer Perumahan/Cluster

**Version:** 1.1
**Date:** 2026-07-12
**Author:** Yudha
**Status:** Ready (minimal)
**Changelog:** v1.1 — Tech Stack (§5) realigned to Vorca Studio's mandatory default stack (`docs/vorca-default-stack.md`): Drizzle/Neon/Better Auth/next-safe-action marked as reserved-not-used-in-v1, added Zod + React Hook Form for the lead form, added Biome + `@t3-oss/env-nextjs`. v1.2 — Resolved §9 Open Questions with minimal/lazy defaults: placeholder pricing, 1 Vercel project per client, WA-only lead form (no backend), reuse template for sales page. Status set to Ready (minimal).

---

## 1. Overview

### 1.1 Product Summary
A pre-built, high-conversion landing page template product specifically for property developers selling perumahan/cluster housing projects. Sold under Vorca Studio as a productized offer: developer buys the template and gets a lightly-customized, deployed landing page (their branding, project details, unit types, location) instead of a full custom-scoped project — faster turnaround and lower price point than a bespoke build, while still positioned as a Vorca Studio service (not a self-serve SaaS).

### 1.2 Goals
- Cut delivery time for a perumahan landing page from a full custom project (weeks) to a productized turnaround (days)
- Create a repeatable revenue line for Vorca Studio at a lower price point than custom Company Profile / Custom Web App work, without diluting the brand
- Convert developer traffic into WhatsApp leads at a measurably higher rate than a generic brochure-style site (via calculator, unit gallery, and location tools baked into the template)

### 1.3 Non-Goals (Out of Scope for v1)
- Self-serve SaaS builder where developer edits content themselves (this is Vorca-delivered, not DIY)
- CMS/admin panel for the developer to update content post-launch (v1 delivers a static site; content updates go through Vorca as a paid revision)
- Apartemen/vertikal or ruko/komersial variants (perumahan/cluster only for v1 — other segments are separate future templates)
- Multi-language support (Bahasa Indonesia only)
- Payment/booking functionality (this is a marketing landing page, not a transaction platform)

---

## 2. Target Customer & Offer

| Segment | Description |
|---|---|
| **Primary buyer** | Small-to-mid developer perumahan/cluster (1-3 active projects, no in-house dev/design team) |
| **Buying trigger** | Launching a new cluster/tahap and needs a landing page fast to start running ads/promosi |
| **Price sensitivity** | Wants something cheaper and faster than a full custom site, but still professional-looking (not a Canva/Linktree-tier result) |

### Offer Tiers

| Tier | Includes | Positioning |
|---|---|---|
| **Template Only** | Source files (Next.js project), setup guide, developer/agency self-deploys | For clients with technical capacity — lower price, no Vorca labor |
| **Template + Setup (primary offer)** | Template + Vorca handles: branding swap (logo, colors, fonts), content input (copy, photos, unit specs, location), deployment to developer's domain or Vorca-hosted subdomain, 1 round of revisions | Main SKU — matches Vorca's studio positioning, fixed scope keeps delivery fast |

---

## 3. Core Template Sections (Content Structure)

Each section below must be explicit content blocks the mockup/build should implement — not generic placeholders.

### Section 1: Hero
**Description:** Full-width hero with project name, tagline, hero image/render of the cluster, primary CTA ("Jadwalkan Survey" / "Chat via WhatsApp"), and a secondary trust bar (e.g. "Sudah 80% terjual", developer logo, legalitas badges — SHM/HGB, IMB/PBG).
**Out of Scope:** Video hero background (static image only for v1, video is a paid add-on).

### Section 2: Keunggulan Lokasi (Location Highlights)
**Description:** Embedded map (Google Maps iframe) + icon list of nearby landmarks (sekolah, tol, rumah sakit, mall) with distance/time.
**Out of Scope:** Interactive custom map with pins (iframe embed only in v1).

### Section 3: Tipe Unit (Unit Types Gallery)
**Description:** Card grid of available unit types — photo/render, tipe (e.g. "Tipe 36/72"), harga mulai dari, spesifikasi singkat (KT/KM, luas tanah/bangunan), CTA per card to WhatsApp with pre-filled message mentioning that unit type.
**Out of Scope:** Live unit availability/stock counter (static "tersedia"/"habis" tag only, manually updated by Vorca on revision).

### Section 4: Simulasi KPR (Mortgage Calculator)
**Description:** Simple client-side calculator — input harga unit, DP %, tenor tahun → output estimasi cicilan bulanan. Pure frontend math, no backend/bank integration.
**Out of Scope:** Real bank rate integration, pre-approval submission flow.

### Section 5: Galeri & Denah (Gallery + Floor Plans)
**Description:** Lightbox image gallery for exterior/interior photos and floor plan images per unit type.
**Out of Scope:** 3D/virtual tour embed (candidate as a paid add-on, not v1 default).

### Section 6: Fasilitas Cluster (Amenities)
**Description:** Icon grid of cluster facilities (keamanan 24 jam, taman, playground, dll).

### Section 7: Testimoni & Kepercayaan
**Description:** Testimonial cards (past buyers, optional), developer track record/portfolio strip (other completed projects), legalitas/partner bank logos.

### Section 8: CTA Penutup + Form/WhatsApp
**Description:** Final conversion section — short lead form (nama, no. HP, minat tipe unit) that formats into a WhatsApp deep link on submit (no backend storage in v1), plus direct WhatsApp floating button present site-wide.
**Out of Scope:** CRM integration / lead storage database (v1 sends straight to WhatsApp; CRM sync is a future paid add-on).

---

## 4. Customization System

To keep "Template + Setup" delivery fast and repeatable, all per-client customization must be data-driven, not code-driven:

- **Single config file** (`content.config.ts` or `content.json`) holding: developer name/logo, color tokens (primary/secondary), project name/tagline, all copy strings, unit type array, gallery image paths, map embed URL, WhatsApp number, testimonials array.
- Swapping a client means editing this one file + dropping in image assets — no touching component code for a standard delivery.
- Color system built on CSS variables / Tailwind theme tokens driven by the config, so rebranding is a config change, not a redesign.

---

## 5. Tech Stack

> Per Vorca Studio's mandatory default stack (`docs/vorca-default-stack.md`). Core layers apply as-is; DB/ORM/Auth are marked **not used in v1** since this is a static, accountless marketing page — they're the designated fallback if a v2 self-serve CMS or lead-storage backend is added (see Open Questions).

| Layer | Technology | Notes |
|-------|-----------|-------|
| **Framework** | Next.js (latest), App Router, Server Components by default | Static/SSG rendering — no backend needed for v1 |
| **Language** | TypeScript, strict mode | |
| **Styling** | Tailwind CSS + shadcn/ui (for cards, lightbox, form inputs) | Themed via CSS variables, theme driven by config tokens |
| **ORM / Database** | Drizzle + PostgreSQL (Neon in prod) — **not used in v1** | Reserved for v2 if lead capture moves off pure WhatsApp-redirect (see Open Questions) |
| **Auth** | Better Auth — **not used in v1** | No accounts in this product; reserved for a future self-serve client dashboard |
| **Content Source** | Single `content.config.ts` per client (see Section 4) | No CMS in v1 |
| **Validation** | Zod | Validates the lead form (Section 8) before building the `wa.me` link |
| **Forms** | React Hook Form + `@hookform/resolvers` (Zod resolver) | Pairs with shadcn `Form` primitives for the lead capture form |
| **Server actions** | next-safe-action — **not used in v1** | No server-side mutation needed (form → client-side WA redirect only); adopt if lead storage is added |
| **Env validation** | `@t3-oss/env-nextjs` | Validates `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_MAPS_EMBED_URL`, etc. per client |
| **Lint + format** | Biome | |
| **Icons** | Lucide | |
| **Maps** | Google Maps iframe embed | |
| **Deployment** | Vercel (one project per client, or subdomain routing from a single deployment) | |
| **Package Manager** | pnpm | |

---

## 6. Delivery Process (Template + Setup SKU)

1. Client fills a structured intake form (project name, unit types + specs, photos, location, WhatsApp number, legalitas info)
2. Vorca clones the template repo, fills `content.config.ts`, drops in client assets
3. Vorca does 1 branding pass (colors/logo/fonts check against client's brand, if any)
4. Deploy to Vercel — client's own domain (if provided) or a Vorca-hosted subdomain (`{client}.vorcastudio.com` or similar)
5. 1 round of client revision included; additional rounds billed separately
6. Handoff: client receives live link + a short usage note (v1 has no self-edit CMS, so future content changes are a paid revision request)

---

## 7. Project Structure

```
perumahan-landing-template/
├── app/
│   ├── page.tsx                  # Single-page landing (all sections)
│   └── layout.tsx
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   └── sections/
│       ├── Hero.tsx
│       ├── LocationHighlights.tsx
│       ├── UnitTypes.tsx
│       ├── MortgageCalculator.tsx
│       ├── Gallery.tsx
│       ├── Amenities.tsx
│       ├── Testimonials.tsx
│       └── CtaForm.tsx
├── config/
│   └── content.config.ts         # Per-client content — the only file that changes per delivery
├── public/
│   └── clients/{slug}/           # Per-client images
├── lib/
│   ├── whatsapp.ts               # WA deep link formatter
│   └── env.ts                    # @t3-oss/env-nextjs schema (WA number, maps embed URL, etc.)
├── biome.json                    # Lint + format config
└── styles/
    └── globals.css               # Tailwind theme tokens
```

---

## 8. Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Delivery time (Template + Setup) | ≤ 3 business days from intake form to live link | Manual tracking per order |
| Lead conversion (WA click-through rate) | > 5% of landing page visitors click WhatsApp CTA | Analytics event tracking (e.g. Plausible/GA) |
| Repeat/referral rate | > 20% of clients order a second cluster/tahap landing page | Manual sales tracking |
| Revision requests within included round | ≤ 1 round needed for 80% of clients | Manual delivery log |

---

## 9. Open Questions (Resolved — Minimal Defaults)

- [x] **Pricing for each tier** — Placeholder (tune later): Template Only ≈ Rp2jt, Template + Setup ≈ Rp7jt. Final numbers before listing on vorcastudio.com.
- [x] **Hosting model** — One Vercel project per client (isolated, easiest custom-domain setup; no multi-tenant routing needed in v1).
- [x] **Lead form backend** — WA-only redirect retained; no Drizzle/Neon/Better Auth/next-safe-action in v1. Revisit only if WA-redirect lead loss becomes a real problem (then activates v2 backend + client dashboard).
- [x] **Sales landing page** — Reuse this same template pattern (one pola for product + client pages), not a separate custom build.

---

*Generated by prd-generator skill — optimized for AI agentic coding tools.*
