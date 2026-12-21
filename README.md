# zwem.coach - Start to Crawl Vilvoorde

A modern, professional website for zwem.coach swimming programs in Vilvoorde, Belgium, built with Next.js 16, Tailwind CSS, and Stripe integration.

## Overview

This is the official website for zwem.coach, offering professional crawl swimming lessons and coaching in Vilvoorde, Belgium. The website is designed for Dutch-speaking audiences (nl_BE) and features coaches Pieter Timmers and Ward Pellegrims. The site provides comprehensive program information and enables online registration through Stripe Payment Links.

## Tech Stack

- **Framework:** Next.js 16 (App Router) with Turbopack
- **React:** React 19
- **Styling:** Tailwind CSS with ocean/athletic theme
- **Animations:** Framer Motion
- **Testing:** Vitest unit tests and Playwright E2E tests
- **Code Formatting:** Prettier
- **Analytics:** Vercel Analytics & Speed Insights
- **Payment:** Stripe Payment Links
- **Language:** Dutch (nl_BE)

## Features

- 🎨 Modern, responsive one-page design
- 🌊 Ocean/athletic themed color palette
- ✨ Smooth animations with Framer Motion
- 💳 Stripe Payment Links integration for multiple groups
- 📱 Fully responsive for all devices
- 🧪 Comprehensive E2E tests with Playwright
- ⚡ Optimized for performance and SEO
- 🌍 Dutch language interface (nl_BE)
- 📄 Legal pages (Privacy Policy & Terms and Conditions)

## Installation

### Requirements

- Node.js 24 (also used by CI)
- npm or yarn

### Steps

1. Clone the repository:

```bash
git clone <repository-url>
cd zwem.coach
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables (see below)

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your Stripe Payment Links and video url:

```env
NEXT_PUBLIC_SITE_URL=https://www.zwem.coach
NEXT_PUBLIC_OG_IMAGE_URL=https://www.zwem.coach/og-image.jpg
NEXT_PUBLIC_STRIPE_JAN_MRT_MONDAY_LINK=https://buy.stripe.com/your-jan-mrt-monday-link
NEXT_PUBLIC_STRIPE_JAN_MRT_WEDNESDAY_LINK=https://buy.stripe.com/your-jan-mrt-wednesday-link
NEXT_PUBLIC_STRIPE_APR_JUN_MONDAY_LINK=https://buy.stripe.com/your-apr-jun-monday-link
NEXT_PUBLIC_STRIPE_APR_JUN_WEDNESDAY_LINK=https://buy.stripe.com/your-apr-jun-wednesday-link
NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0645_LINK=
NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0745_LINK=
NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0645_LINK=
NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0745_LINK=
NEXT_PUBLIC_HERO_VIDEO_URL=https://your-vercel-blob-url.vercel-storage.com/your-video.mp4
NEXT_PUBLIC_STRIPE_OPEN_WATER_TRAINING_LINK=https://buy.stripe.com/your-open-water-link
```

For every course registration slot, the environment variable controls its status: omit the variable while registration is not open, set it to an empty value when the session is full, or provide its Stripe Payment Link to enable registration. This applies to both Vilvoorde and Aalst slots. The separate open-water training link is not a course registration slot.

## Scripts

```bash
# Development server (with Turbopack)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Format code with Prettier
npm run format

# Run E2E tests
npm run test:e2e

# Run unit tests and generate coverage
npm run test:unit
npm run test:unit -- --coverage

# Run E2E tests in headed mode
npm run test:e2e:headed

# Run E2E tests in UI mode
npm run test:e2e:ui
```

## Project Structure

```
zwem.coach/
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Root layout with fonts & analytics
│   │   ├── page.tsx                      # Homepage
│   │   ├── globals.css                   # Global styles
│   │   ├── privacybeleid/
│   │   │   └── page.tsx                  # Privacy policy page
│   │   └── algemene-voorwaarden/
│   │       └── page.tsx                  # Terms and conditions page
│   ├── components/
│   │   ├── design-system/                # Reusable UI primitives (Button, Card, Layout, List, etc.)
│   │   └── site/                         # Site-specific compositions grouped by feature
│   │       ├── coaches/                  # Coaches section & profile
│   │       ├── courses/                  # Schedule section, course content & registration actions
│   │       ├── hero/                     # Hero section, layout & CTA button
│   │       ├── layout/                   # Site-wide layout components (Footer)
│   │       ├── legal/                    # Legal page content composition
│   │       ├── pricing/                  # Pricing section, gear list & price summary
│   │       └── program/                  # Program section & feature content
│   ├── content/
│   │   ├── home-content.ts               # Homepage copy, schedule & pricing data
│   │   └── legal-content.ts              # Legal content (terms & privacy)
│   └── lib/
│       └── site-config.ts                # Site configuration constants
├── tests/
│   ├── homepage.spec.ts                  # Homepage E2E tests
│   ├── unit/                             # Vitest unit and component tests
│   ├── page-styling.spec.ts              # Design-system styling boundary tests
│   └── button-link.types.tsx             # Type-level regression tests for ButtonLink
├── public/                               # Static assets
├── tailwind.config.mjs                   # Tailwind configuration
├── playwright.config.ts                  # Playwright configuration
├── vitest.config.ts                      # Vitest and coverage configuration
├── next.config.mjs                       # Next.js configuration
├── open-next.config.ts                   # OpenNext Cloudflare configuration
├── wrangler.jsonc                        # Cloudflare Workers configuration
└── package.json                          # Dependencies
```

## Deployment

### Cloudflare Workers

Install dependencies with `npm ci`, then run
`./node_modules/.bin/opennextjs-cloudflare build` to build the production Worker
using OpenNext.

Cloudflare Workers Builds uses the same command.
OpenNext and Wrangler are pinned in `package.json` and `package-lock.json` so
builds use the same toolchain locally and in Cloudflare.

### Vercel (Recommended)

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com) and import your repository

3. Configure environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_STRIPE_JAN_MRT_MONDAY_LINK`
   - `NEXT_PUBLIC_STRIPE_JAN_MRT_WEDNESDAY_LINK`
   - `NEXT_PUBLIC_STRIPE_APR_JUN_MONDAY_LINK`
   - `NEXT_PUBLIC_STRIPE_APR_JUN_WEDNESDAY_LINK`
   - `NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0645_LINK`
   - `NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0745_LINK`
   - `NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0645_LINK`
   - `NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0745_LINK`
   - `NEXT_PUBLIC_STRIPE_OPEN_WATER_TRAINING_LINK`
   - `NEXT_PUBLIC_HERO_VIDEO_URL`
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_OG_IMAGE_URL`

4. Deploy!

## Testing

Vitest runs unit and component tests. `npm run test:unit -- --coverage` reports coverage for
all TypeScript source files, including untested files, and writes Cobertura XML
for GitHub Code Quality. Browser execution is not included in this report.

The website includes comprehensive E2E tests for:

- ✅ Hero section and CTA scroll functionality
- ✅ All content sections visibility
- ✅ Course schedule, slots, and registration link states
- ✅ Design-system styling boundaries
- ✅ Responsive design on mobile
- ✅ Contact information in footer
- ✅ Metadata and SEO

Run tests:

```bash
npm run test:e2e
```

## Styling & Design

The project uses an ocean/athletic theme:

- **Primary Color:** Deep ocean blue (#0369a1)
- **Secondary Color:** Coastal blue (#0ea5e9)
- **Accent Color:** Bright cyan (#06b6d4)
- **Fonts:** Inter (body text), Poppins (headings), Jua (hero branding)
- **Animations:** Framer Motion for smooth transitions

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- ⚡ Lighthouse Score: 95+
- 📦 Optimized bundle size
- 🖼️ Image optimization with Next.js
- 🚀 Fast page loads with Vercel Edge Network

## Support & Contact

For questions or issues about the website, create an issue in this GitHub repository.

## License

Copyright (c) 2026 zwem.coach (Ward Pellegrims CV)

All rights reserved.
