# contextunity-theme

Shared design tokens, light/dark themes, Tailwind bridge, and zero-flicker theme switcher for the ContextUnity ecosystem (Commerce, ERP, KB, Forge, and optional integration with GridViewSpec and `contextunity-website`).

## Structure

- `docs/architecture/` — architecture, 3-layer model, token contract, load order, lint & contrast invariants, migration sequence.
- `docs/adr/` — Architecture Decision Records (`0001`–`0003`).
- `src/tokens/` — canonical token dictionary (semantic names and defaults).
- `src/themes/` — named themes (`graphite`, `pegasus`), each providing full light + dark values.
- `src/bridges/` — framework bridges (e.g. Tailwind CSS mapping for Commerce and KB).
- `src/switcher/` — minimal inline/deferred light/dark theme switcher script (single storage key, pre-paint application).
- `templates/zola/` — shared Zola/Tera site theme (landing + docs) for `contextunity`, `contextunity-acdd`, and `grid-view-spec` websites. Excluded from published package artifacts (only `src/` is packaged).

## Principles

1. **Zero business logic**: pure CSS + minimal switcher JS; optional thin Django static/template wrapper.
2. **No upward dependencies**: does not import Commerce, ERP, KB, Forge, or GridViewSpec.
3. **Single source of truth for colors**: raw color literals (`#...`, `rgb(...)`, `hsl(...)`, `oklch(...)`) belong only in `src/themes/`.
4. **Components stay in host apps**: this package owns tokens, themes, and switcher state — never UI widgets.
