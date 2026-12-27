# contextunity-theme

Shared design tokens, light/dark base themes, framework bridges, and pre-paint theme switcher for the ContextUnity ecosystem.

## What's Inside

| Path | Published in package | Purpose |
|---|---|---|
| `src/tokens/tokens.css` | Yes | Canonical `--cu-*` dictionary (static typography, radii, spacing, layout) |
| `src/themes/obsidian.css` | Yes | Base theme (`obsidian`, light + dark) derived from `contextunity-website` |
| `src/switcher/switcher.js` | Yes | Pre-paint + runtime `window.CuTheme` (`cu-theme` key, `cm-theme` fallback, `prefers-color-scheme`, `.dark` sync) |
| `src/bridges/gridviewspec.css` | Yes | Cascade bridge mapping GridViewSpec `--cm-*` → `--cu-*` |
| `scripts/check-themes.mjs` | Dev / CI | Checks token completeness and WCAG AA contrast (`>= 4.5:1`) in light & dark |
| `tests/switcher.test.mjs` | Dev / CI | Unit tests for `switcher.js` |
| `templates/zola/` | **No** | Shared Zola/Tera site theme (landing + docs) for `contextunity-website`, `contextunity-acdd`, and `grid-view-spec` |
| `docs/architecture/` | No | Architecture, token dictionary, theme/switcher contract, bridges, invariants & `.acdd/lint/` rules |
| `docs/adr/` | No | Architecture Decision Records (`0001`–`0003`) |

## Quick Start

1. Load stylesheets in cascade order:
   ```html
   <link rel="stylesheet" href="gridviewspec.css" />          <!-- if used -->
   <link rel="stylesheet" href="cu-theme/tokens.css" />
   <link rel="stylesheet" href="cu-theme/obsidian.css" />
   <link rel="stylesheet" href="cu-theme/bridges/gridviewspec.css" /> <!-- if GridViewSpec is used -->
   <link rel="stylesheet" href="host.css" />
   ```
2. Set `<html data-theme="obsidian">` and load `cu-theme/switcher.js` synchronously in `<head>` before paint.
3. Custom host theme: define `:root[data-theme="<name>"][data-color-scheme="light|dark"]` in your own CSS file (override `--cu-*` tokens) and set `<html data-theme="<name>">`.

## Verification

```bash
node scripts/check-themes.mjs
node --test tests/switcher.test.mjs
```

## Packaging Boundary

Only `src/` is included in published package artifacts. `templates/zola/` is consumed directly from this repository (e.g. via `sparse-checkout: templates/zola`) by static sites.

## Principles

- **Zero business logic**: pure CSS + minimal switcher JS; optional thin Django wrapper.
- **No upward dependencies**: zero coupling to Commerce, ERP, KB, Forge, or `grid-view-spec`.
- **Single source of truth for colors**: raw color literals belong only in theme files (`src/themes/*.css` or host theme files).
- **Components stay in host apps**: this repository owns tokens, themes, and switcher state — never UI widgets.
