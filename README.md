# AD LAB Landing Page

Production-ready single-page marketing site for AD LAB, a marketing and advertising company focused on high-converting Meta ads. Built with Next.js App Router, TypeScript (strict), and CSS Modules.

## Prerequisites

- Node.js 20.x or newer (LTS recommended)

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build (Static Export)

This project uses `output: 'export'` in `next.config.ts` to emit a fully static site in the `out/` directory.

```bash
npm run build
```

The static files are written to `out/`. Deploy that folder to any static host (Netlify, Cloudflare Pages, S3, GitHub Pages with an `export` step, etc.).

## Project Structure

```
├── app/
│   ├── layout.tsx          Root layout, fonts, global metadata, shell UI
│   ├── page.tsx            Landing page composition and page metadata
│   ├── globals.css         Design tokens, reset, utilities
│   ├── layout.module.css   Layout-specific body styles
│   └── page.module.css     Main landmark spacing
├── components/
│   ├── CookieConsent/
│   ├── FAQ/
│   ├── Features/
│   ├── FinalCTA/
│   ├── Footer/
│   ├── Hero/
│   ├── MobileStickyCTA/
│   ├── Navbar/
│   ├── Reveal/
│   ├── ScrollToTop/
│   ├── Showcase/
│   ├── SocialFloat/
│   ├── Stats/
│   ├── Testimonials/
│   └── TrustedBy/
├── hooks/
│   ├── usePrefersReducedMotion.ts
│   ├── useScrollReveal.ts
│   └── useSectionSpy.ts
├── public/
│   └── favicon.svg
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Sections (Scroll Order)

1. **Navbar** — Sticky navigation with anchor links, mobile menu, scroll-aware styling, and primary CTA.
2. **Hero** — Value proposition, primary and secondary actions, editorial visual with mock interface and imagery.
3. **Trusted By** — Proof metrics and a marquee-style partner name strip.
4. **Features** — Three alternating story blocks with imagery and copy.
5. **Showcase** — Method narrative with before/after framing and a large visual panel.
6. **Testimonials** — Carousel with controls, dots, and timed rotation (paused on hover).
7. **Stats** — Animated counters triggered on scroll into view.
8. **FAQ** — Single-open accordion with height animation.
9. **Final CTA** — Closing conversion section with mailto-based consultation action.
10. **Footer** — Compact brand row, links, social icons, copyright.

Additional UI: cookie consent dialog, floating social chat shortcuts, mobile sticky CTA bar, and scroll-to-top control.

## External Resources

- **Fonts:** Space Grotesk and DM Sans via `next/font/google` (self-hosted by Next.js).
- **Imagery:** Placeholder photos from `https://picsum.photos` with deterministic seeds for stable visuals across builds.

Replace placeholder contact emails, social URLs, and `metadataBase` / Open Graph URLs with your production domain before launch.
