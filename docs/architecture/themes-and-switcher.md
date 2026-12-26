# Themes and Switcher

This document defines the contract for `src/themes/<name>.css` and `src/switcher/switcher.js`.

## 1. HTML Root Attribute Contract

Two orthogonal attributes live on `document.documentElement` (`<html>`), plus the `.dark` compatibility class:

| Mechanism | Values | Owner | Purpose |
|---|---|---|---|
| `data-theme` | `"graphite"` (default) or any host theme name | Server template / host config | Selects the named **palette**. |
| `data-color-scheme` | `"light"` \| `"dark"` | `switcher.js` | Selects the active **mode**. |
| `class="dark"` | present iff dark mode | `switcher.js` | Required by GridViewSpec CSS/JS and Commerce Tailwind `dark:` variant. |

> **Migration note:** Existing hosts currently store `"light"` / `"dark"` in `data-theme`. Under `contextunity-theme`, `data-theme` is strictly the palette name and `data-color-scheme` is the mode.

## 2. Theme File Format (`src/themes/<name>.css`)

Each theme file defines **100%** of the themed tokens from [token-dictionary.md](token-dictionary.md) in both modes, plus `color-scheme` for native form controls and scrollbars.

```css
/* src/themes/graphite.css */
:root[data-theme="graphite"],
:root[data-theme="graphite"][data-color-scheme="light"] {
  color-scheme: light;
  --cu-bg: #f8fafc;
  /* ... every themed token ... */
}

:root[data-theme="graphite"][data-color-scheme="dark"] {
  color-scheme: dark;
  --cu-bg: #0f172a;
  /* ... every themed token ... */
}
```

### Rules
- **Single source of color literals**: `#hex`, `rgb()`, `hsl()`, `oklch()` appear **only** inside `src/themes/<name>.css`.
- **No partial themes**: A theme file may not omit a token and rely on another theme's fallback.
- **No layout or component selectors**: Only `:root[data-theme="..."]` blocks setting `--cu-*` custom properties and `color-scheme`.
- **Base Themes (Light + Dark) & Host Extensions**:
  - `contextunity-theme` ships **two** baseline modes out of the box — **light** and **dark** (Graphite palette derived from current `contextunity-website` / Commerce) — with all primitives for both modes, the shared switcher logic, and optional helpers/overlays so host projects never duplicate theme logic.
  - Additional palettes may be added when genuinely needed; product-specific themes belong in the host repository.
  - Any host project can plug in its own theme by shipping a single CSS file defining `:root[data-theme="<name>"][data-color-scheme="light|dark"]` (either overriding selected `--cu-*` tokens on top of the base theme, or defining 100% of dictionary tokens standalone) and setting `<html data-theme="<name>">`.
  - Custom host themes are validated with the same completeness and WCAG AA contrast checker shipped by `contextunity-theme`.

## 3. Switcher Contract (`src/switcher/switcher.js`)

### Storage & Migration
- **Canonical key**: `localStorage["cu-theme"]` with values `"light"` or `"dark"`. Absence means "follow system `prefers-color-scheme`".
- **One-time migration from Commerce (`cm-theme`)**:
  1. Read `localStorage.getItem("cu-theme")`.
  2. If null, read `localStorage.getItem("cm-theme")`.
  3. If `"light"` or `"dark"`, write it to `cu-theme` and remove `cm-theme`.
  4. If still null, resolve via `window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"`.

### Pre-Paint Lifecycle (Zero FOUC)
The switcher is split into two phases (or a single tiny inline `<script>` in `<head>` before stylesheets paint):
1. **Pre-paint (`<head>`, synchronous)**:
   - Resolves mode (`cu-theme` → `cm-theme` fallback → `prefers-color-scheme`).
   - Sets `html.dataset.colorScheme = mode`.
   - Toggles `html.classList.toggle("dark", mode === "dark")`.
   - Wraps `localStorage` access in `try/catch` (private browsing / restricted iframes).
2. **Runtime API (`window.CuTheme`)**:
   - `get()` → `"light" | "dark"` (resolved active mode).
   - `getPreference()` → `"light" | "dark" | "system"`.
   - `set(mode)` → persists `"light" | "dark"` to `cu-theme` (or removes key for `"system"`), updates `data-color-scheme` + `.dark`, dispatches `cu:theme-change` `CustomEvent({ detail: { mode, preference } })`.
   - `toggle()` → flips active mode and persists.
   - Listens to `matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ...)` and updates live when preference is `"system"`.
   - Listens to `window.addEventListener("storage", ...)` so multiple tabs stay synchronized.
