# Nexease Website

Marketing site for Nexease, a cybersecurity consulting firm for SMBs. Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Development

```bash
npm install
npm run dev       # start local dev server (with hot reload)
npm run build     # build the static site to dist/
npm run preview   # preview the production build locally
```

## Deployment

The site is a static build (`npm run build` → `dist/`) intended for Netlify or Vercel. `netlify.toml` configures the Netlify build command and publish directory; both platforms auto-detect Astro with zero extra config.

## Project structure

- `src/pages/` — one file per route (`index.astro` is `/`, `services.astro` is `/services`, etc.)
- `src/layouts/BaseLayout.astro` — shared `<head>`, fonts, and page shell
- `src/components/` — shared `Nav` and `Footer`
- `src/styles/global.css` — Tailwind entrypoint and theme tokens (fonts, etc.)
- `public/` — static assets served as-is (favicon, etc.)
- `_prototype/` — the original single-file HTML prototype, kept for reference only; not part of the built site
