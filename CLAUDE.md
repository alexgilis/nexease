# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

This repo is the marketing site for Nexease, a cybersecurity consulting firm targeting SMBs. It's an [Astro](https://astro.build) static site styled with [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`), built for static hosting on Netlify/Vercel. See `README.md` for setup/deploy details.

## Commands

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

There is no test suite or linter configured. There's no `_prototype/` build path — it's the original single-file HTML mockup kept for reference only and is never imported by the Astro build.

## Architecture

- **Routing**: file-based via `src/pages/*.astro`. Each `.astro` file there is a route (`services.astro` → `/services`). Adding a page = adding a file here.
- **Shared shell**: `src/layouts/BaseLayout.astro` renders `<head>` (meta, fonts, favicon) and wraps `<Nav />` / page content (`<slot />`) / `<Footer />`. Every page imports it and passes `title` and `description` props — these are the actual `<title>`/meta description for that route, not decorative, so keep them accurate per page.
- **Nav/Footer link lists**: `src/components/Nav.astro` and `Footer.astro` each hardcode the same `links` array of route → label. When adding, removing, or renaming a page, update both arrays (there's no single source of truth linking them — they're intentionally kept simple/static rather than derived).
- **Styling**: Tailwind utility classes only, applied inline in markup. `src/styles/global.css` is the Tailwind entrypoint (`@import "tailwindcss"`) plus `@theme` tokens for the two font families and a couple of global rules (smooth scroll, selection color). There's no separate component CSS.
- **Static assets**: anything in `public/` is served as-is at the site root (e.g. `public/favicon.svg` → `/favicon.svg`).

## Design system / theme

The site uses a consistent dark, "tactical/military operations" visual language that all copy and new sections should match:

- **Palette**: black background, white text, zinc grays for secondary text/borders, sparing use of emerald (status/active indicators) and amber (metrics/highlights) as accent colors.
- **Typography**: Inter for body/headings (`font-sans`), IBM Plex Mono for labels, eyebrows, numbering, and metadata (`font-mono`), typically uppercase with wide tracking.
- **Section pattern**: each page section has a `border-t border-zinc-800` divider, a numbered mono eyebrow label (e.g. `[ 01 // Capabilities ]`), a large light-weight heading with a secondary phrase in `text-zinc-400`, then body copy. The eyebrow numbers are historical section numbers from when this was a single scrolling page — they don't need to be sequential across routes, just internally consistent per page.
- **Copy tone**: sections lean on a militaristic/operational metaphor (e.g. Capabilities/`/services` is framed as mapping and defending a city — "The Survey", "The Siege Response", "The Ramparts", etc.) layered over real, accurate service names — keep both the metaphor and the literal service description intact when editing copy so the offering stays clear to visitors.
- Service/capability cards are laid out as a hairline-divided grid (`gap-px bg-zinc-800` trick) rather than individual bordered boxes.
- `/contact` is the one section that inverts to a light background (`bg-white text-black`) — intentional visual break to signal the CTA, not an inconsistency to "fix".

## Page map

| Route | File | Content |
|---|---|---|
| `/` | `src/pages/index.astro` | Hero + trust stats |
| `/services` | `src/pages/services.astro` | Capabilities/services grid |
| `/approach` | `src/pages/approach.astro` | 4-step process (Recon → Fortify → Deploy → Sustain) |
| `/about` | `src/pages/about.astro` | "Who We Are" / mission narrative |
| `/contact` | `src/pages/contact.astro` | Contact details / CTA (light-mode section) |
| `/404` | `src/pages/404.astro` | Not-found page |
