# Architecture — `contextunity-theme`

## Purpose

Centralize colors, spacing, radii, shadows, table tokens, and light/dark theme switching in one neutral package so Commerce, ERP, KB, Forge (and optionally `contextunity-website`) share a single visual contract without duplicating palettes or coupling to each other.

## Three-Layer Model

1. **Dictionary (`src/tokens/`)**
   - Defines the canonical semantic CSS custom properties (`--cu-*` or canonicalized `--cm-*` — see [ADR-0002](../adr/0002-canonical-token-dictionary-and-accent-resolution.md)) and documents what each token means:
     - Surfaces (`bg`, `surface`, `surface-subtle`, `surface-elevated`)
     - Borders & dividers (`border`, `border-strong`)
     - Typography (`text`, `text-muted`, `text-inverse`)
     - Brand / interactive (`primary`, `primary-hover`, `accent-subtle`)
     - Semantic states (`success`, `warning`, `danger`, `info` + subtle/fg variants)
     - Table / GridViewSpec bridge (`table-bg`, `table-header-bg`, `table-row-hover`, `table-border`, `table-selected-bg`)
     - Geometry & elevation (`radius-*`, `shadow-*`, `space-*`)
2. **Themes (`src/themes/`)**
   - Named palettes providing **every** dictionary token in both `light` and `dark` modes:
     - `graphite` — Graphite + Cobalt (extracted from Commerce as baseline).
     - `pegasus` — Night Blue + Silver + Gold.
   - Selected via `data-theme="<name>"` and `data-color-scheme="light" | "dark"` on `<html>`.
3. **Bridges (`src/bridges/`)**
   - Thin CSS variable mappings for host frameworks:
     - Tailwind bridge (`tailwind.css`) for Commerce and KB (`--primary`, `--yellow`, etc. mapped to canonical tokens).
     - GridViewSpec bridge (`gridviewspec.css`) mapping `--cm-*` table variables to canonical tokens.

## Load Order Contract

Host applications MUST load stylesheets in this order:

```
1. grid-view-spec (base minimal styles + fallback --cm-* defaults)
2. contextunity-theme (dictionary + selected theme + optional bridge)
3. host application styles (layout, components, rare per-app token overrides)
```

`grid-view-spec` MUST continue to work standalone without `contextunity-theme` installed.

## Theme Switcher Contract

- Single storage key across all ContextUnity apps: `cu-theme` (values: `light`, `dark`, or unset = system `prefers-color-scheme`).
- Applied via a tiny pre-paint script in `<head>` to prevent FOUC (flash of unstyled/wrong-theme content).
- Respects `window.matchMedia('(prefers-color-scheme: dark)')` when no explicit user choice is stored.

## Non-Negotiable Rules (Invariants)

1. **INV-THEME-PURE-COLORS**: Direct color literals (`#hex`, `rgb()`, `hsl()`, `oklch()`) are allowed **only** inside `src/themes/*.css`. Host apps and `src/bridges/` must reference tokens only; enforced by linter.
2. **INV-THEME-SEMANTIC-STATES**: State colors (`success`, `warning`, `danger`, `info`) are reserved for semantic status only — never for decoration or branding.
3. **INV-THEME-COMPLETENESS**: Automated test verifies every theme defines 100% of dictionary tokens in both `light` and `dark` variants.
4. **INV-THEME-CONTRAST**: Automated test verifies text-on-surface contrast meets WCAG AA (`>= 4.5:1` for normal text, `>= 3:1` for large text/UI components) in both `light` and `dark` variants.
5. **INV-THEME-ZERO-COUPLING**: `contextunity-theme` has zero runtime or build dependency on any ContextUnity product repo.

## Migration Sequence

1. **Dictionary**: Reconcile token names across `grid-view-spec`, Commerce, Forge, and KB; resolve the `--cm-accent` collision ([ADR-0002](../adr/0002-canonical-token-dictionary-and-accent-resolution.md)).
2. **Baseline theme (`graphite`)**: Extract Commerce palette into `src/themes/graphite.css`. Verify Commerce screens have zero visual regression.
3. **Forge**: Replace inline `_design_tokens.html` palette with `contextunity-theme`; migrate `cu-theme` switcher to shared script.
4. **ERP**: Attach `contextunity-theme` + GridViewSpec bridge; remove ad-hoc colors from `erp.css`.
5. **KB**: Connect via Tailwind bridge; remove duplicated `--primary`/`--yellow` definitions.
6. **Pegasus theme**: Add `src/themes/pegasus.css` (night blue, silver, gold) passing completeness and contrast gates.
7. **Marketing / Demo sites**: Optional token adoption in `contextunity-website` and `gridviewspec-demo` ([ADR-0003](../adr/0003-gridviewspec-independence-and-website-boundary.md)).
