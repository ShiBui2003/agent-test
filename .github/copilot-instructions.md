# Copilot Instructions — Northwind Studio

This repository is a small, single-page Next.js (App Router) marketing website for Northwind Studio. It has no backend, database, or authentication.

## Project Structure

- `app/layout.tsx` — Root HTML shell, `Inter` font loaded via `next/font/google`, page metadata, and skip-to-content link.
- `app/globals.css` — Tailwind CSS v4 import and CSS custom properties for light/dark mode and the deep teal accent palette.
- `app/page.tsx` — Composes the single page from the section components inside `<main>`.
- `components/Header.tsx` — Sticky header with brand name and anchor navigation (`#features`, `#about`, `#contact`).
- `components/Hero.tsx` — Hero section with eyebrow label, main heading, subheading, and primary button.
- `components/Features.tsx` — Three feature cards in a responsive grid.
- `components/About.tsx` — Short about section.
- `components/CallToAction.tsx` — Full-width call-to-action band (`#contact`).
- `components/Footer.tsx` — Footer with brand summary, anchor links, and copyright notice.

## Where Text and Styles Live

- **Visible text:** Always stored directly as plain JSX text inside the relevant component file under `components/` (or metadata in `app/layout.tsx`). Never hide copy inside images, data/config modules, or JSON files.
- **Styles:** Theme tokens (background, foreground, muted text, surfaces, borders, deep teal accent, and light/dark mode overrides) live in `app/globals.css`. Layout, spacing, and typography use Tailwind CSS utility classes directly on JSX elements.

## Editing Rules

1. **Make the smallest change that satisfies the request.** Edit only the component(s) or styles needed.
2. **Keep every section in its own file under `components/`** and keep all visible copy as plain JSX text.
3. **Never touch config or dependencies** (`package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`) unless explicitly asked.
4. **Preserve accessibility and responsiveness.** Use semantic HTML, maintain readable contrast in both light and dark modes, and keep anchor IDs in sync with navigation links.
5. **Run `npm run lint` and `npm run build` before finishing** and fix any errors introduced by your changes. (On Windows PowerShell where script execution policy blocks `npm.ps1`, run `npm.cmd run lint` and `npm.cmd run build`.)
