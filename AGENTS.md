# Repository Guidelines

## Project Structure & Module Organization

This portfolio uses React 19, React Router 8 in SPA mode, TypeScript, Vite, and Tailwind CSS 4.

- `app/root.tsx` defines the application shell; `app/routes.ts` and `app/routes/home.tsx` configure the home route.
- `app/pages/landingPage/landingPage.tsx` assembles the page from `app/sections/`.
- `app/components/` contains shared UI and animation components.
- `app/data/portfolio.tsx` centralizes projects, experience, skills, education, and destination links.
- `app/assets/` holds imported images and SVGs; `public/` holds files served directly, such as a CV PDF.
- `app/app.css` and `app/section-transitions.css` define styling. `build/client/` and `.react-router/types/` are generated outputs; do not edit them manually.

## Build, Test, and Development Commands

Use Node.js 24 and npm with the committed `package-lock.json`.

- `npm ci`: install dependencies from the lockfile.
- `npm run dev`: start the development server with hot reload.
- `npm run typecheck`: generate route types and run TypeScript checks.
- `npm run build`: produce the static site in `build/client/`.
- `npm run start`: preview the build at `http://localhost:3000`.
- `docker build -t cv-enrique-tun .`: build the Nginx image; run it with `docker run -p 3000:3000 cv-enrique-tun`.

## Coding Style & Naming Conventions

Follow existing two-space indentation, double quotes, and semicolons. Use typed functional React components, PascalCase component names/files, and camelCase variables/functions. Preserve existing route and page naming. Use `import type` for type-only imports and `~/` for imports rooted in `app/`.

TypeScript strict mode is enabled. No ESLint or Prettier configuration is present. Reuse CSS theme variables and preserve Spanish interface copy, accessible labels, and reduced-motion behavior.

## Testing Guidelines

No automated test framework, test naming convention, or coverage threshold is configured. Run `npm run typecheck` and `npm run build` before submitting changes. For UI changes, manually check mobile/desktop layouts, both themes, keyboard navigation, links, and reduced-motion settings.

## Commit & Pull Request Guidelines

History predominantly uses `feat:` and `fix:` with short Spanish descriptions; prefer consistent lowercase prefixes. Keep commits focused. PRs should describe the change, link relevant issues, report validation, and include screenshots for visual changes.

## Deployment & Configuration

Keep `ssr: false` and the static host's `index.html` fallback unless intentionally changing architecture. Configure real links in `destinations` within `app/data/portfolio.tsx`; use `mailto:` for email and `/cv.pdf` for a PDF stored in `public/`. Never place secrets in client code or public assets.

## Repository Skills

- [React Router](.agents/skills/react-router/SKILL.md): read before changing routing, navigation, loaders/actions, forms, or rendering configuration. Follow Framework Mode guidance for this SPA.
