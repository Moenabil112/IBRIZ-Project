# IBRIZ Financial Technology — Bilingual Financial Dashboard

Institutional Arabic/English investment dashboard for the proposed IBRIZ Financial Technology platform: Saudi infrastructure for allocated-gold ownership, proof-of-custody, controlled settlement and bank-grade digital assurance.

## Scope

- Separate Arabic RTL and English LTR presentation modes
- Qualified-investor capital formation and five-year protection structure
- 2027–2031 financial trajectory and interactive valuation scenarios
- `Reserve Class R` / `Client Class C` control architecture
- `bank-embedded GaaS` operating model
- Institutional governance, use-of-proceeds and evidence-based capital releases
- Downloadable investor, target-bank, brand and financial-model materials

The application is B2B institutional material. It does not represent a retail token, deposit, public payment instrument, confirmed bank appointment or regulatory approval.

## Technology

- React 19
- Next.js 16 (App Router)
- Local font packages: Manrope, IBM Plex Sans and Noto Kufi Arabic

### Deployment targets

The application supports two build targets, kept deliberately separate:

- **Native Next.js (default, Vercel)** — `npm run build` runs `next build` and
  produces a provider-neutral Next.js build. It does not depend on
  `.openai/hosting.json`, Wrangler, Cloudflare bindings, D1 or R2, and builds
  from a fresh clone where `.openai/` is absent.
- **Cloudflare/Vinext (optional, preserved)** — `npm run build:cloudflare`
  produces the Vinext/Cloudflare Worker artifact via Vite 8, the Cloudflare Vite
  plugin and Wrangler. Use the `:cloudflare` scripts for that path.

## Run locally

Prerequisites: Node.js `>=22.13.0`.

```bash
npm ci
npm run dev            # native Next.js dev server
```

Validation:

```bash
npm run lint
npm test               # native content and asset-integrity tests
npm run build          # native Next.js production build
npm run test:vercel-smoke   # HTTP smoke test against `next start`
```

Cloudflare compatibility path:

```bash
npm run dev:cloudflare
npm run build:cloudflare
npm run test:cloudflare
```

## Main source

- `app/page.tsx` — bilingual dashboard and financial content
- `app/globals.css` — IBRIZ institutional visual system and responsive layout
- `public/brand/` — Allocated Portal logo and people-free cinematic imagery
- `public/downloads/` — controlled investor and target-bank publications
- `worker/index.ts` — Cloudflare Worker entry point

## Brand system

The visual direction is **Saudi Institutional Modernism**.

- Obsidian Navy `#071A24`
- Midnight Ledger `#0B2B36`
- Champagne Gold `#C9A45C`
- Brushed Gold `#E2C889`
- Saudi Emerald `#0B6B57`
- Pearl Ivory `#F4F0E7`

## Qualification

IBRIZ Financial Technology is a proposed Saudi company and operating structure. Gold and IP contributions, ownership percentages, valuations, bank operating models and release mechanics remain subject to independent appraisal, due diligence, definitive contracts and legal, tax, Shari’ah and regulatory review. Banque Saudi Fransi is a target host-bank pathway only; no appointment, approval or partnership is claimed.

## Project leadership

- Project Developer: Dr. Mohamed Nabil Abderrahim — Chief of Innovation — Project Architect — `+212 663 177 864`
- ATLAS Golden Mining KSA: Eng. Abubakr Alrefaie — `+966 53 856 6999`
- Email: `akanil.consulting@proton.me`

Confidential institutional working material · 31 July 2026
