# Invariants and Verification

Every rule in `contextunity-theme` is paired with an automated check. No invariant is enforced by code review alone.

## Invariant Matrix

| ID | Rule | Scope | Automated Verification |
|---|---|---|---|
| `INV-THEME-PURE-COLORS` | Raw color literals (`#hex`, `rgb()`, `rgba()`, `hsl()`, `hsla()`, `oklch()`, named CSS colors except `transparent`/`currentColor`/`inherit`) are allowed **only** in `src/themes/*.css`. | `src/tokens/`, `src/bridges/`, and migrated host CSS/templates | CSS linter rule / regex check fails CI if any raw color literal appears outside `src/themes/*.css`. |
| `INV-THEME-SEMANTIC-STATES` | State tokens (`--cu-success*`, `--cu-warning*`, `--cu-danger*`, `--cu-info*`) are reserved for semantic status indicators only — never for branding or decoration. | Host apps & `src/bridges/` | Code review + bridge audit ensuring brand/primary utilities never map to state tokens. |
| `INV-THEME-COMPLETENESS` | Every theme file in `src/themes/*.css` defines **100%** of the themed tokens declared in `src/tokens/tokens.css` in both `light` and `dark` blocks. | `src/themes/*.css` | Schema test parses `tokens.css` for required themed `--cu-*` names and asserts exact set equality against both `[data-color-scheme="light"]` and `[data-color-scheme="dark"]` blocks of every theme. |
| `INV-THEME-CONTRAST` | Every foreground/background token pair meets WCAG 2.1 AA contrast: `>= 4.5:1` for normal text, `>= 3.0:1` for large text, icons, and UI control borders. | `src/themes/*.css` | Automated contrast test computes relative luminance ratios for all declared fg/bg pairs in both `light` and `dark` modes for every theme. |
| `INV-THEME-NO-AMBIGUOUS-ACCENT` | Neither `--cu-accent` nor any untyped accent alias may exist in `src/tokens/` or `src/themes/`. | `src/` | Dictionary lint check rejects `--cu-accent` without an explicit role suffix. |
| `INV-THEME-ZERO-COUPLING` | `contextunity-theme` has zero imports or dependencies on Commerce, ERP, KB, Forge, or `grid-view-spec`. | Entire repo | Dependency/manifest check confirms zero product-repo references in `package.json`, `pyproject.toml`, and `src/`. |

## ACDD Lint Rules (`.acdd/lint/*.yaml`)

These rules run via `acdd lint` (both in `contextunity-theme` and in migrated host repositories):

| Rule ID | Applies to | Fails on | Allowed / Exemptions |
|---|---|---|---|
| `cu/no-raw-colors` | `src/tokens/`, `src/bridges/`, host CSS & HTML `<style>` | Any `#hex`, `rgb()`, `rgba()`, `hsl()`, `hsla()`, `oklch()`, `oklab()`, `color-mix()` with raw literals, or named CSS colors | `var(--cu-*)`, `transparent`, `currentColor`, `inherit`, `initial`, `unset`. Raw literals allowed **only** in theme files (`src/themes/*.css` or host-declared `themes/*.css`). |
| `cu/no-ambiguous-accent` | All CSS/HTML in package and hosts | Declaration or `var()` usage of `--cu-accent` or `--cm-accent` (after host migration) | `--cu-primary`, `--cu-primary-hover`, `--cu-accent-subtle`, or explicit role-suffixed tokens. |
| `cu/theme-file-pure-tokens` | `src/themes/*.css` and host custom theme files | Any selector other than `:root[data-theme=...]` or any property other than `--cu-*` and `color-scheme` | Only `:root[data-theme="..."]` blocks setting `--cu-*` and `color-scheme`. |
| `cu/no-important-on-tokens` | `src/bridges/` and host CSS | `!important` on any `--cu-*` or `--cm-*` custom property | Cascade load order (`Tailwind → GridViewSpec → theme → bridge → host`) resolves precedence without `!important`. |
| `cu/no-state-color-as-brand` | `src/bridges/` and host CSS | Mapping `--cu-primary*` or brand utilities to `--cu-success*` / `--cu-warning*` / `--cu-danger*` / `--cu-info*` | State tokens used strictly on status/alert/badge/validation semantics. |

## Contrast Pairs Matrix (Minimum Required Checks)

The baseline theme (`graphite`) and any host custom theme MUST pass WCAG AA for at least these pairs in both `light` and `dark`:

- Primary text (`--cu-text`) on `--cu-bg`, `--cu-surface`, `--cu-surface-subtle` (`>= 4.5:1`)
- Muted text (`--cu-text-muted`) on `--cu-bg`, `--cu-surface` (`>= 4.5:1`)
- Primary button text (`--cu-primary-fg`) on `--cu-primary` and `--cu-primary-hover` (`>= 4.5:1`)
- Semantic state foregrounds (`--cu-success-fg`, `--cu-warning-fg`, `--cu-danger-fg`, `--cu-info-fg`) on their respective subtle/solid backgrounds (`>= 4.5:1`)
- Table text on `--cu-table-bg`, `--cu-table-header-bg`, `--cu-table-row-hover`, `--cu-table-selected-bg` (`>= 4.5:1`)
- Interactive borders (`--cu-border-strong`, focus ring) on `--cu-bg` / `--cu-surface` (`>= 3.0:1`)

## Verification Gate Order

Before any theme or dictionary PR merges:
1. **Lint**: `INV-THEME-PURE-COLORS` + `INV-THEME-NO-AMBIGUOUS-ACCENT`
2. **Completeness**: `INV-THEME-COMPLETENESS` across all `src/themes/*.css`
3. **Contrast**: `INV-THEME-CONTRAST` across all `src/themes/*.css` (light + dark)
4. **Switcher unit test**: `cu-theme` persistence, `cm-theme` one-time migration, `prefers-color-scheme` fallback, `data-color-scheme` + `.dark` sync
