# Prem Gupta — Portfolio

A premium, high-performance personal portfolio for **Prem Gupta**, _SDE II — Frontend Engineer_ at Jarvis Technology & Strategy Consulting. Built with the Next.js App Router and a hand-crafted motion system.

**Mobile Lighthouse: 99 · Desktop: 100 · Accessibility / Best Practices / SEO: 100.**

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` design tokens) |
| Animation | [`motion`](https://motion.dev) (Framer Motion) |
| Theming | `next-themes` (dark default, system-aware) |
| Icons | `lucide-react` + inline brand SVGs |
| Fonts | Geist + Geist Mono via `next/font` (self-hosted) |

Deliberately dependency-light — no UI kit, no state library.

---

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
```

### Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Dev server (Turbopack, HMR) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

> ⚠️ **Measure performance against a production build** (`npm run build && npm start`), never `npm run dev` — the dev bundle is unminified and unrepresentative.

### Environment

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata, sitemap, robots, OG. Falls back to the Vercel production URL, then `localhost`. |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout, metadata, JSON-LD, providers
│   ├── page.tsx              # Section composition
│   ├── globals.css           # Design tokens + keyframes (Tailwind v4)
│   ├── sitemap.ts robots.ts manifest.ts      # SEO route handlers
│   ├── opengraph-image.tsx   # Generated 1200×630 social preview (next/og)
│   └── icon.tsx apple-icon.tsx               # Generated branded icons
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── sections/             # Hero, About, Skills, Experience, Highlights,
│   │                         #   Projects, Services, Certifications,
│   │                         #   TechStack, Contact
│   ├── ui/                   # Reveal, SectionHeading, ThemeToggle,
│   │                         #   AnimatedCounter, RadialProgress, Magnetic,
│   │                         #   ScrollProgress, ParticleField
│   └── icons/brand.tsx       # GitHub / LinkedIn / X glyphs (lucide v1 dropped brand icons)
├── lib/
│   ├── data.ts               # ← single source of truth for ALL content
│   ├── motion.ts             # Shared variants / easings
│   ├── site.ts               # Canonical URL resolution
│   └── utils.ts              # cn() classnames helper
└── providers/theme-provider.tsx
```

**All content lives in `src/lib/data.ts`** — profile, skills, experience, projects, certifications, socials. Edit that one file to make the site yours; components read from it.

---

## Sections

Hero · Tech Stack · About · Skills (interactive "Technical Matrix") · Experience · Engineering Highlights · Projects (case studies) · Expertise · Certifications · Contact · Footer.

## Features

- **Light / dark theme** with no flash of incorrect theme.
- **Interactive constellation background** (Canvas 2D, no deps) — animated + cursor-reactive on desktop, a static frame on mobile for performance, disabled under `prefers-reduced-motion`.
- **Motion system** — staggered scroll reveals, magnetic buttons, headline text-reveal, animated counters, radial capability meters, top scroll-progress bar.
- **Fully responsive** (320px → ultra-wide); nav collapses to a drawer below `xl`.
- **Accessibility** — semantic HTML, `aria` states, keyboard-navigable, reduced-motion honored.
- **SEO** — `metadataBase`, canonical, Open Graph + Twitter cards, generated OG image, sitemap, robots, web manifest, and `Person` JSON-LD structured data.

---

## Performance Notes

Mobile score is protected by mobile-specific tuning that leaves the desktop experience untouched: static particle frame, frozen ambient animations, reduced blur radius, DPR cap, idle-deferred animation start, and an LCP fix that paints the hero heading before hydration.

---

## Deployment (Vercel)

1. Push to GitHub and import the repo in Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
3. Deploy. Run Lighthouse against the live URL.

---

## Before Going Live

- [ ] Replace placeholder project links (`liveUrl` / `repoUrl`) in `src/lib/data.ts`.
- [ ] Replace `public/resume.pdf` with your real résumé.
- [ ] Verify social handles in `src/lib/data.ts`.
