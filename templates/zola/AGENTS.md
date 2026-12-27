# Shared Zola Theme (`templates/zola/`)

Shared Zola/Tera site theme (landing + docs) for `contextunity-website`, `contextunity-acdd/website`, and `grid-view-spec/website`.

## Boundary & Packaging

- This directory is **excluded** from published `contextunity-theme` package artifacts (only `src/` is packaged).
- Sites consume `templates/zola/` directly from this repository (local symlink or CI `sparse-checkout: templates/zola`).

## Rule of Two (CSS & Template Promotion)

- **Keep site-specific landing sections local** in the site's `sass/site.scss` (loaded via `extra.site_css = "site.css"`) built on top of `var(--cu-*)` tokens and theme primitives (`.btn`, `.badge`, `.card`, tables, callouts).
- **Promote a pattern into `templates/zola/sass/theme.scss`** (with a neutral, product-agnostic name) **only when at least 2 sites** actually use it.
- Reason: HTML templates are opt-in, but CSS in `theme.scss` is compiled and shipped to **every** site's `theme.css`.
