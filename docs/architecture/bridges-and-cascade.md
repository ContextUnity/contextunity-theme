# Bridges, Cascade, and Packaging

This document defines stylesheet load order, framework bridges, distribution packaging, and boundaries for `grid-view-spec`, `contextunity-website`, and `grid-view-spec-demo`.

## 1. Mandatory Load Order

Host applications MUST load stylesheets in this exact cascade order:

```
1. Tailwind (base/utilities, if used by host)
2. grid-view-spec (gridviewspec.css — standalone --cm-* defaults)
3. contextunity-theme dictionary + theme (tokens.css, themes/<name>.css)
4. contextunity-theme bridges (bridges/gridviewspec.css, bridges/tailwind.css)
5. Host application CSS (layout, components, rare per-app token overrides)
```

Why this order:
- `gridviewspec.css` establishes safe defaults when `contextunity-theme` is absent.
- `bridges/gridviewspec.css` loads **after** `gridviewspec.css` and overrides `--cm-*` variables by referencing `--cu-*`, without `!important` and without modifying `grid-view-spec`.
- Host CSS loads last so app-specific layout and rare semantic overrides win cleanly.

## 2. Bridges (`src/bridges/`)

Bridges contain **zero** raw color literals — only `var(--cu-*)` mappings.

| File | Target | Consumers | Responsibility |
|---|---|---|---|
| `src/bridges/gridviewspec.css` | GridViewSpec `--cm-*` | Commerce, ERP, Forge | Maps every `--cm-*` table, surface, border, text, and state variable to its canonical `--cu-*` token. |
| `src/bridges/tailwind.css` | Tailwind CSS v4 (`@theme`) | Commerce | Exposes `--cu-*` tokens as Tailwind v4 `@theme` color/radius/shadow utilities and binds `@custom-variant dark` to `.dark`. |
| `src/bridges/tailwind-v3.preset.js` | Tailwind CSS v3 (`presets`) | KB | Maps KB's Tailwind v3 theme keys (`primary`, `yellow`, surfaces, borders, text) to `var(--cu-*)`. |

## 3. Packaging

1. **Pure CSS + JS core (canonical artifact)**:
   - Zero build-time or runtime dependency on Python, Django, Node, or any ContextUnity product repo.
   - Consumable directly by static sites, Zola/HTML, JS bundlers, or Python apps.
2. **Optional thin Django wrapper**:
   - Exposes `src/` under `static/contextunity_theme/...` via `INSTALLED_APPS`.
   - Provides a minimal template tag / partial for `<head>` pre-paint switcher inclusion and `<link>` tags in the canonical load order.
   - Contains zero models, zero views, zero business logic — safe to include in ERP without violating product-isolation ADRs.

## 4. Boundaries

### `grid-view-spec` and `grid-view-spec-demo`
- `grid-view-spec` MUST remain **100% standalone**: zero dependency on `contextunity-theme`, shipping its own minimal neutral `--cm-*` defaults.
- External adopters override `--cm-*` with any design system they choose.
- ContextUnity hosts get `contextunity-theme` styling automatically by loading `src/bridges/gridviewspec.css` after `gridviewspec.css`.
- `grid-view-spec-demo` loads `grid-view-spec` standalone by default to prove out-of-the-box usability, and may optionally include a demo theme switcher to showcase external token overrides.

### `contextunity-website`
- Consumes only the pure CSS core (`tokens.css`, `themes/<name>.css`, `switcher.js`) for brand palette, surfaces, text, and light/dark sync (`cu-theme`).
- Keeps marketing-specific hero gradients, display typography scale, and landing layouts local so marketing design iterations never bloat the application token dictionary.
