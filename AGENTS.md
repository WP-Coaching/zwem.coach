# AGENTS.md

## Project Overview

**Zwem Coach Website** is a modern Next.js application built for swimming coaching services. It uses React 19, Next.js 15 (App Router), and Tailwind CSS for styling. The project features a responsive design with interactive elements powered by Framer Motion.

### Key Technologies

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS, Framer Motion
- **Language:** TypeScript
- **Testing:** Playwright (E2E)
- **Performance:** Vercel Analytics & Speed Insights

## Setup Commands

- **Install dependencies:** `npm install`
- **Install Playwright browsers:** `npx playwright install --with-deps`
- **Start development server:** `npm run dev` (uses Turbopack)
- **Build for production:** `npm run build`
- **Run production server:** `npm run start`

## Development Workflow

- **Dev Server:** Use `npm run dev` to start the development server with hot-reloading.
- **Environment Variables:** Check `.env.example` for required environment variables.
- **Component Architecture:**
  - UI components are located in `src/components/`.
  - Static/Config data is in `src/lib/site-config.ts`.
  - Page and legal content are in `src/content/home-content.ts` and `src/content/legal-content.ts`.
- **Pages:**
  - Homepage: `src/app/page.tsx`
  - Legal: `src/app/algemene-voorwaarden/page.tsx` and `src/app/privacybeleid/page.tsx`.

## Testing Instructions

- **Run all E2E tests:** `npm run test:e2e`
- **Run tests in headed mode:** `npm run test:e2e:headed`
- **Open Playwright UI:** `npm run test:e2e:ui`
- **CI Configuration:** Tests are automatically run on push/PR to `main` via GitHub Actions (`.github/workflows/test.yml`).

## Code Style

- **Linting:** `npm run lint` (ESLint)
- **Formatting:** `npm run format` (Prettier)
- **Design system:** Keep domain-agnostic UI primitives in `src/components/design-system/` (exported from `index.ts`) with reusable APIs free of course, coach, or registration content:
  - `Section` and `Layout` for page structure and grid/stack variants (`wideStack`, `threeColumn`, `wideTwoColumn`, `narrow`, `twoColumn`)
  - `Container` and `PageMain` for width and page height
  - `Card` for surface variants (`raised`, `outlined`, `accent`, `interactive`); `CardHeader`, `CardContent`, and `CardFooter` are boxless, children-only groupings (not focusable or styleable containers), and `CardTitle` / `CardDescription` provide card typography
  - `SectionHeading` for section titles and lead copy
  - `Button` and `ButtonLink` for call-to-action controls; `DisabledButtonLink` for unavailable actions
  - `List` for bulleted and checked lists
  - Variants describe presentation rather than site content; `Section`, `Layout`, and `Card` omit `className` so callers compose variants rather than overriding styles. Design tokens (colours, typography, shadows, gradients, and animation) live in `tailwind.config.mjs`, with CSS custom properties and global document styles in `src/app/globals.css`.
- **Site compositions:** Group site-specific compositions built from primitives by feature under `src/components/site/`; put site-wide layout components (such as `Footer`) in `src/components/site/layout/`, and use `src/components/site/shared/` only when a composition is shared across multiple features. Compose these components in pages and sections.
- **Page and section styling:** Keep `className` styling out of page and section components. Preserve the existing appearance and behavior when extracting styles.
- **Content and configuration:** Keep static page copy and structured content (such as schedule, pricing, and legal text) in `src/content/` and pass it into page sections via props; keep utilities, helpers, and site-wide configuration (`site-config.ts`) in `src/lib/`. Keep long, page-specific formatted prose (such as coach biographies) in its section component unless reused.
- **Types:** Ensure all new components and functions are properly typed with TypeScript.

## Build and Deployment

- **Output:** The build process generates a `.next` folder.
- **Deployment:** Optimized for Vercel. Ensure `npm run build` passes before deployment.
- **CI/CD:** GitHub Actions handles test validation.

## Additional Notes

- **Language:** The primary content of the website is in Dutch.
- **Icons:** Typically handled via React components or standard icon libraries (check `src/components` for specific patterns).
- **Images:** Public assets are in `public/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
