# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Astro dev server (localhost:4321)
npm run build     # Production build into dist/
npm run preview   # Serve dist/ locally
```

Node version is pinned in `.nvmrc` (24). Astro 7 requires Node ≥22.23.4.

## Architecture

Static **Astro 7** site, deployed on Netlify (`netlify.toml` holds build settings, headers, and 301 redirects for historical post URLs). No React, no GraphQL, no CSS-in-JS.

The owner is not a JS developer and edits the site by hand. Keep content in Markdown, keep code minimal and commented, and preserve the rule that a page's URL matches its file path. `README.md` documents where everything lives; keep it accurate when structure changes.

### Content

- **Pages** are Markdown files in `src/pages/` (`index.md`, `cv.md`, `works.md`, `404.md`) using `layout: ../layouts/PageLayout.astro`. PageLayout adds a `page-<name>` class derived from the URL so CSS can target one page.
- **Posts** are in `src/content/writing/YYYY-MM-DD-<slug>.md`, loaded by the `writing` collection (`src/content.config.mjs`, Zod schema). Frontmatter: `title`, `date`, `draft`, `path` (`/writing/<slug>`, which determines the URL), optional `featuredImage`, `tags`.
- Post helpers (sorting, drafts in dev only, future-dated posts hidden from lists, date format, reading time, excerpts, tag slugs via lodash `kebabCase` to match old Gatsby URLs) are in `src/lib/posts.mjs`.
- Routes: `src/pages/writing/index.astro`, `writing/[slug].astro`, `tags/index.astro`, `tags/[tag].astro`, `rss.xml.js`.

### Markdown pipeline

`astro.config.mjs` uses the `unified()` processor from `@astrojs/markdown-remark` (not Astro 7's default Sätteri) so local plugins run:
- `src/plugins/figure-captions.mjs` (rehype): a paragraph containing only an image becomes `<figure>` with the alt text as `<figcaption>`, plus a 700px `sizes` hint.
- `src/plugins/section-breaks.mjs` (remark): `***` gets class `dinkus` (drawn as `*  *  *`); `---` stays a plain `<hr>`.
- `smartypants: false` keeps quotes straight, matching the old site.

Images in `src/images/` referenced from Markdown are optimized automatically (`image.layout: "constrained"`).

### Styling

All CSS is in `src/styles/global.css`: section 1 is color/font variables (light default, `[data-theme="dark"]` overrides), sections 2–3 are base styles carried over verbatim from the old site's typography.js and layout.css, then component and per-page sections. No scoped `<style>` blocks in components.

Light is the default theme; the toggle in `src/components/Header.astro` stores the choice in localStorage, and an inline script in `BaseLayout.astro` applies it before paint. The nav list comes from `src/config.mjs` (`NAV`); analytics (GoatCounter) is off until `SITE.goatcounter` is set.

## Code Style

Prettier config (`.prettierrc`): no semicolons, double quotes, 2-space indentation, ES5 trailing commas.
