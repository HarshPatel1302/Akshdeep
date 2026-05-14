# Akshdeep Builder & Developer — marketing site

Production-oriented marketing experience for Akshdeep (Next.js App Router), with Lenis smooth scroll (GSAP ticker + ScrollTrigger), Framer Motion, and content-driven project pages.

## Requirements

- Node.js 18+

## Setup

```bash
npm install
```

## Scripts

```bash
npm run dev       # Local development
npm run build     # Production build
npm run start     # Serve production output
npm run lint      # ESLint
```

Typecheck (configured separately from Next):

```bash
npx tsc --noEmit
```

## Environment

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used in `metadataBase`, JSON-LD, `sitemap`, and `robots`. Defaults to `https://www.akshdeepbuilders.in` if unset. |

## Content

Company details live in `data/company.ts`. Projects and imagery are wired from `data/projects.ts` under `public/projects/`.

Lead forms POST to `/api/contact` (validated with Zod; responses are acknowledged in-console for now — wire to CRM/email as needed).

## Structure

- `app/` — routes, API, globals, layout shell
- `components/` — layout, sections, UI primitives, contact form
- `lib/` — utilities, schemas, scroll helpers
