# Token dictionary

The dictionary defines the canonical `--cu-*` names. It has two classes of token:

- **Themed** tokens depend on the palette or the mode. `src/tokens/tokens.css` declares each name, and every theme assigns it in both its light and its dark block.
- **Static** tokens are geometry. `tokens.css` assigns them once, and themes do not redefine them.

```css
/* src/tokens/tokens.css */
:where(:root) {
  /* Themed: declared without a value, so a theme that omits one is detectable. */
  --cu-bg: initial;
  --cu-surface: initial;
  /* … every themed token … */

  /* Static */
  --cu-radius-sm: 0.5rem;
  --cu-radius-md: 0.75rem;
  --cu-radius-lg: 1rem;
}
```

`initial` makes a custom property guaranteed-invalid, so `var(--cu-bg)` behaves as if the name were never set. That keeps the file free of colour literals while making it the machine-readable list that the [completeness check](invariants-and-verification.md#inv-theme-completeness) reads.

## Naming

`--cu-<role>[-<variant>]`. Names describe a role, never a hue. The exceptions are the three categorical hues below.

| Suffix | Meaning |
|---|---|
| (none) | The base value of the role |
| `-fg` | Text or icon on a solid fill of that role |
| `-subtle` | Pale background tint of that role |
| `-subtle-fg` | Text on that tint |
| `-line` | Border in that role |
| `-hover` | Hover value of that role |

## Themed tokens

The Graphite columns are extracted from the `:root` and `.dark, [data-theme="dark"]` blocks of Commerce's `cm-commerce-host.css`, except where the source column says otherwise. In `color-mix()` cells, `S` stands for `var(--cu-surface)` and `P` for `var(--cu-primary)`, and the interpolation space is always `in srgb`.

### Surfaces

| Token | Use | Graphite light | Graphite dark | Source |
|---|---|---|---|---|
| `--cu-bg` | Page canvas | `#f3f5f8` | `#141920` | `--cm-bg` |
| `--cu-surface` | Cards, panels, dialogs | `#ffffff` | `#1b212b` | `--cm-surface` |
| `--cu-surface-elevated` | Raised chrome: toolbars, menus | `#f8f9fb` | `#212835` | `--cm-surface-raised` |
| `--cu-surface-subtle` | Recessed fills, secondary buttons | `#eef1f5` | `#272f3d` | `--cm-muted-surface` |
| `--cu-surface-hover` | Neutral hover fill | `#edf1f7` | `#2a3342` | `--cm-hover` |
| `--cu-surface-input` | Form control background | `#ffffff` | `#161b23` | `--cm-input-bg` |
| `--cu-flyout-bg` | Floating navigation and command surfaces | `#eaeffb` | `#232d42` | `--cm-flyout-bg` |
| `--cu-flyout-border` | Edge of a flyout | `#9db3ee` | `#5d77b8` | `--cm-flyout-border` |
| `--cu-scrim` | Layer behind a modal | `rgba(16, 24, 40, 0.42)` | `rgba(5, 8, 13, 0.62)` | `--cm-scrim` |
| `--cu-scrollbar` | Scrollbar thumb | `#b4bdcb` | `#465268` | `--cm-scrollbar` |

### Borders and text

| Token | Use | Graphite light | Graphite dark | Source |
|---|---|---|---|---|
| `--cu-border` | Dividers and card edges | `#dde2ea` | `#2f394a` | `--cm-border` |
| `--cu-border-strong` | Emphasised edges, resize handles | `#c3cbd8` | `#445066` | `--cm-border-strong` |
| `--cu-text` | Body text | `#131b2a` | `#e9edf4` | `--cm-text` |
| `--cu-text-secondary` | Text between body and muted | `color-mix(var(--cu-text) 70%, var(--cu-text-muted))` | same | New: Forge and the website have this role, Commerce does not |
| `--cu-text-muted` | Labels, hints, metadata | `#566275` | `#a3afc2` | `--cm-muted` |

There is no `--cu-text-inverse`. Text on a fill uses the `-fg` token of that fill, because the correct ink differs by role and by mode.

### Interactive

| Token | Use | Graphite light | Graphite dark | Source |
|---|---|---|---|---|
| `--cu-primary` | Vivid brand and interactive colour: links, primary buttons, active marks | `#2857d6` | `#86a8ff` | `--cm-primary` |
| `--cu-primary-hover` | Primary hover | `#1f47b8` | `#a3bdff` | `--cm-primary-hover` |
| `--cu-primary-fg` | Text on a primary fill | `#ffffff` | `#0c1322` | `--cm-primary-fg` |
| `--cu-primary-line` | Border of an active or selected element | `color-mix(P 32%, var(--cu-border))` | same | `--cm-primary-line` |
| `--cu-accent-subtle` | Pale, opaque selection or highlight background | `color-mix(P 10%, S)` | `color-mix(P 16%, S)` | `--cm-primary-soft` |
| `--cu-focus-ring` | Keyboard focus outline | `var(--cu-primary)` | same | `--cm-ring` |

### Semantic states

These are reserved for status. See [INV-THEME-SEMANTIC-STATES](invariants-and-verification.md#inv-theme-semantic-states).

| Token | Graphite light | Graphite dark | Source |
|---|---|---|---|
| `--cu-success` | `#0b7a4b` | `#4fd39b` | `--cm-success` |
| `--cu-success-subtle` | `color-mix(#10b981 12%, S)` | `color-mix(#10b981 16%, S)` | `--cm-tone-success-bg` |
| `--cu-success-subtle-fg` | `var(--cu-success)` | same | `--cm-tone-success-fg` |
| `--cu-success-line` | `color-mix(#10b981 38%, S)` | `color-mix(#10b981 44%, S)` | `--cm-tone-success-border` |
| `--cu-warning` | `#9a5b00` | `#f6c35b` | `--cm-warning` |
| `--cu-warning-subtle` | `color-mix(#f59e0b 14%, S)` | `color-mix(#f59e0b 16%, S)` | `--cm-tone-warning-bg` |
| `--cu-warning-subtle-fg` | `var(--cu-warning)` | same | `--cm-tone-warning-fg` |
| `--cu-warning-line` | `color-mix(#f59e0b 42%, S)` | `color-mix(#f59e0b 44%, S)` | `--cm-tone-warning-border` |
| `--cu-danger` | `#cf3038` | `#ff7b76` | `--cm-destructive` |
| `--cu-danger-fg` | `#ffffff` | `#1d0a0a` | `--cm-destructive-fg` |
| `--cu-danger-subtle` | `color-mix(#ef4444 10%, S)` | `color-mix(#ef4444 17%, S)` | `--cm-tone-danger-bg` |
| `--cu-danger-subtle-fg` | `#b3252c` | `#ff9a95` | `--cm-tone-danger-fg` |
| `--cu-danger-line` | `color-mix(#ef4444 36%, S)` | `color-mix(#ef4444 46%, S)` | `--cm-tone-danger-border` |
| `--cu-info` | `#1d4fc4` | `#8fb4ff` | `--cm-info` |
| `--cu-info-subtle` | `color-mix(#2f6bea 10%, S)` | `color-mix(#5b8dff 16%, S)` | `--cm-tone-info-bg` |
| `--cu-info-subtle-fg` | `var(--cu-info)` | same | `--cm-tone-info-fg` |
| `--cu-info-line` | `color-mix(#2f6bea 34%, S)` | `color-mix(#5b8dff 44%, S)` | `--cm-tone-info-border` |

Only danger has a solid-fill `-fg` token, because only danger is used as a button fill. Add another when a host needs one.

### Categorical hues

These distinguish categories that carry no status. A host that needs a decorative colour uses these, not a state token.

| Token | Use | Graphite light | Graphite dark | Source |
|---|---|---|---|---|
| `--cu-violet` | Categorical badge text, numeric marks | `#6d3cc4` | `#c4a6ff` | `--cm-accent-purple-fg` |
| `--cu-violet-subtle` | Categorical badge background | `color-mix(#8b5cf6 11%, S)` | `color-mix(#8b5cf6 18%, S)` | `--cm-accent-purple-bg` |
| `--cu-orange` | Pinned columns, negative values | `#b4550f` | `#f0a060` | GridViewSpec `--cm-orange` |
| `--cu-teal` | Base hue for mapped-row tints | `#0ea5a4` | `#2dd4bf` | Hue inside `--cm-row-mapped-bg` |

### Table

| Token | Use | Graphite light | Graphite dark | Source |
|---|---|---|---|---|
| `--cu-table-bg` | Table card | `var(--cu-surface)` | same | `--cm-table-surface-bg` |
| `--cu-table-border` | Grid lines and table edge | `var(--cu-border)` | same | `--cm-table-border-color` |
| `--cu-table-header-bg` | Header row | `#f6f7fa` | `#202733` | `--cm-table-head-bg` |
| `--cu-table-stripe-bg` | Alternate rows | `#fafbfc` | `#1e2430` | `--cm-stripe-bg` |
| `--cu-table-row-hover` | Hovered row | `var(--cu-surface-hover)` | same | `--cm-table-row-hover-bg` |
| `--cu-table-selected-bg` | Selected row; translucent so stripes show through | `color-mix(P 11%, transparent)` | `color-mix(P 18%, transparent)` | `--cm-selected-bg` |

### Elevation

Shadows contain colour, so they are themed.

| Token | Use | Graphite light | Graphite dark | Source |
|---|---|---|---|---|
| `--cu-shadow-sm` | Resting card | `0 1px 2px rgba(16, 24, 40, 0.05)` | `0 1px 2px rgba(0, 0, 0, 0.3)` | First layer of `--cm-shadow` |
| `--cu-shadow-md` | Raised card, menu | `0 1px 2px rgba(16, 24, 40, 0.05), 0 8px 24px -8px rgba(16, 24, 40, 0.12)` | `0 1px 2px rgba(0, 0, 0, 0.3), 0 10px 28px -8px rgba(0, 0, 0, 0.5)` | `--cm-shadow` |
| `--cu-shadow-lg` | Dialogs and overlays | `0 4px 10px rgba(16, 24, 40, 0.08), 0 20px 48px -12px rgba(16, 24, 40, 0.28)` | `0 4px 12px rgba(0, 0, 0, 0.35), 0 24px 56px -12px rgba(0, 0, 0, 0.65)` | `--cm-shadow-overlay` |

## Static tokens

| Token | Value | Source |
|---|---|---|
| `--cu-radius-sm` | `0.5rem` | Commerce `--cm-radius-control` |
| `--cu-radius-md` | `0.75rem` | Commerce `--cm-radius-card`, Forge `--cm-radius`, GridViewSpec `--cm-table-surface-radius` |
| `--cu-radius-lg` | `1rem` | Forge `--cm-radius-lg` |

The prefix `--cu-space-*` is reserved and has no tokens. No sibling repository has a shared spacing scale: GridViewSpec owns grid density (`--cm-page-gap`, `--cm-table-row-height`), and Commerce owns its shell (`--cm-pim-gutter`, `--cm-pim-rail-width`). Fonts, z-index and layout widths also stay with their owners.

## Cross-repo mapping

A dash means the repository has no equivalent. Forge names come from `_design_tokens.html`, and KB names are Tailwind colour keys from `ui/tailwind.config.ts`.

| Canonical | Commerce | Forge | KB | GridViewSpec |
|---|---|---|---|---|
| `--cu-bg` | `--cm-bg` | `--cm-bg` | `primary-dark` | `--cm-bg` |
| `--cu-surface` | `--cm-surface` | `--cm-surface` | `background-dark` | `--cm-surface` |
| `--cu-surface-elevated` | `--cm-surface-raised`, `--cm-surface-2` | `--cm-surface-elevated` | `primary` | `--cm-surface-2` |
| `--cu-surface-subtle` | `--cm-muted-surface`, `--cm-surface-3`, `--cm-secondary` | — | — | `--cm-surface-3` |
| `--cu-surface-hover` | `--cm-hover` | — | — | `--cm-hover` |
| `--cu-surface-input` | `--cm-input-bg` | — | — | — |
| `--cu-flyout-bg`, `--cu-flyout-border` | `--cm-flyout-bg`, `--cm-flyout-border` | — | — | — |
| `--cu-scrim` | `--cm-scrim` | — | — | `--cm-backdrop` |
| `--cu-scrollbar` | `--cm-scrollbar` | — | — | — |
| `--cu-border` | `--cm-border` | `--cm-border`, `--cm-border-subtle` | — | `--cm-border` |
| `--cu-border-strong` | `--cm-border-strong` | — | — | — |
| `--cu-text` | `--cm-text`, `--cm-secondary-fg` | `--cm-text` | — | `--cm-text` |
| `--cu-text-secondary` | — | `--cm-text-secondary` | — | — |
| `--cu-text-muted` | `--cm-muted` | `--cm-muted` | — | `--cm-muted` |
| `--cu-primary` | `--cm-primary` | **`--cm-accent`** | **`accent`** | `--cm-primary`, **`--cm-accent`** |
| `--cu-primary-hover` | `--cm-primary-hover` | `--cm-accent-hover` | `accent-hover` | — |
| `--cu-primary-fg` | `--cm-primary-fg`, `--cm-primary-contrast` | — | `text-black` on `bg-accent` | `--cm-primary-contrast` |
| `--cu-primary-line` | `--cm-primary-line` | — | — | — |
| `--cu-accent-subtle` | `--cm-primary-soft`, **`--cm-accent`** | `--cm-accent-glow` | — | `--cm-primary-soft` |
| `--cu-focus-ring` | `--cm-ring` | — | `accent` in `ring-accent` | — |
| `--cu-<state>` | `--cm-success`, `--cm-warning`, `--cm-destructive`/`--cm-danger`, `--cm-info` | `--cm-success`, `--cm-warning`, `--cm-danger`, `--cm-info` | — | `--cm-success`, `--cm-warning`, `--cm-danger`, `--cm-info` |
| `--cu-danger-fg` | `--cm-destructive-fg` | — | — | — |
| `--cu-<state>-subtle` | `--cm-tone-<state>-bg`, `--cm-accent-{green,amber,red,blue}-bg` | — | — | the same names |
| `--cu-<state>-subtle-fg` | `--cm-tone-<state>-fg`, `--cm-accent-{green,amber,red,blue}-fg` | — | — | the same names |
| `--cu-<state>-line` | `--cm-tone-<state>-border` | — | — | `--cm-tone-<state>-border` |
| `--cu-violet`, `--cu-violet-subtle` | `--cm-accent-purple-fg`, `--cm-accent-purple-bg` | `--cm-gradient-end` | — | `--cm-violet`, `--cm-accent-purple-{fg,bg}` |
| `--cu-orange` | — (inherits GridViewSpec) | — | — | `--cm-orange` |
| `--cu-teal` | hue of `--cm-row-mapped-bg` | — | — | — |
| `--cu-table-bg` | `--cm-table-surface-bg`, `--cm-table-shell-bg` | — | — | `--cm-table-surface-bg` |
| `--cu-table-border` | `--cm-table-border-color`, `--cm-table-surface-border`, `--cm-table-shell-border` | — | — | `--cm-table-border-color`, `--cm-table-surface-border` |
| `--cu-table-header-bg` | `--cm-table-head-bg` | — | — | `--cm-table-head-bg` |
| `--cu-table-stripe-bg` | `--cm-stripe-bg` | — | — | `--cm-stripe-bg` |
| `--cu-table-row-hover` | `--cm-table-row-hover-bg` | — | — | `--cm-table-row-hover-bg` |
| `--cu-table-selected-bg` | `--cm-selected-bg` | — | — | — |
| `--cu-shadow-sm` | — | `--cm-shadow-sm` | — | — |
| `--cu-shadow-md` | `--cm-shadow`, `--cm-glass-shadow` | `--cm-shadow-md` | — | `--cm-shadow` |
| `--cu-shadow-lg` | `--cm-shadow-overlay` | `--cm-shadow-lg` | — | `--cm-toast-shadow` |
| `--cu-radius-sm` | `--cm-radius-control` | — | — | — |
| `--cu-radius-md` | `--cm-radius-card` | `--cm-radius` | — | `--cm-table-surface-radius` |
| `--cu-radius-lg` | — | `--cm-radius-lg` | — | — |

ERP declares no colour tokens. `erp.css` reads GridViewSpec's names (`--cm-bg`, `--cm-surface`, `--cm-border`, `--cm-text`, `--cm-muted`, `--cm-hover`, `--cm-primary`, `--cm-primary-soft`, `--cm-danger`), so the GridViewSpec column applies to it.

### Values that stay in the host

These have one consumer and can be derived from the dictionary, so they are host-local variables without literals.

| Host | Local variable | Definition |
|---|---|---|
| Commerce | `--cm-row-mapped-bg` | `color-mix(in srgb, var(--cu-teal) 7%, var(--cu-surface))`; 9% in dark |
| Forge | `--cm-nav-bg`, `--cm-surface-glass` | `color-mix()` of `--cu-bg` or `--cu-surface` with `transparent` |
| Forge | `--cm-gradient-start`, `--cm-gradient-end` | `var(--cu-primary)`, `var(--cu-violet)` |
| Forge | `--cm-shadow-glow` | A shadow whose colour is `color-mix(in srgb, var(--cu-primary) 10%, transparent)` |

### KB inverts the brand names

In KB, `primary` is a navy **surface** and `accent` is the gold **interactive** colour: `.btn-primary` is `bg-accent text-black`, while page sections use `bg-primary-dark`. The mapping follows the role, so KB `accent` becomes `--cu-primary`, and KB `primary` becomes a surface token.

The `:root` variables in KB's `tailwind.css` (`--yellow`, `--primary`, `--primary-dark`, `--background-dark`) have no `var()` reference in `ui/`. They duplicate the literals in `tailwind.config.ts` and need deletion, not a bridge.

## `--cm-accent` resolution

"Accent" has four meanings in the sibling source:

| Where | Definition | Role |
|---|---|---|
| Forge, `_design_tokens.html` | `--cm-accent: #6366f1` / `#818cf8` | Vivid brand colour |
| GridViewSpec, `tokens.css` | `--cm-accent: var(--cm-primary)` | Vivid brand colour |
| Commerce, `cm-commerce-host.css` | `--cm-accent: var(--cm-primary-soft)` | Pale highlight background |
| Commerce Tailwind, `build_pim_tailwind_css.py` | `--color-accent: var(--cm-hover)` | Neutral hover fill, the shadcn convention |

Commerce's definition is the outlier. No Commerce rule reads `var(--cm-accent)`. The only GridViewSpec rule that does is the spinner edge in `lazy.css`, so Commerce's override turns a vivid spinner pale.

**Resolution**

| Name | Rule |
|---|---|
| `--cu-primary` | The vivid interactive colour, in every host |
| `--cu-accent-subtle` | The pale selection background, in every host |
| `--cu-accent` | Never defined; the token lint rejects it |
| `--cm-accent` | Set only by the GridViewSpec bridge, to `var(--cu-primary)`, which preserves GridViewSpec's own meaning |

| Repository | Change |
|---|---|
| Commerce | Delete the `--cm-accent` declaration. Keep `--color-accent: var(--cu-surface-hover)`, because `bg-accent` is a Tailwind class name, not a token. |
| Forge | Replace the 25 `var(--cm-accent)` references with `var(--cu-primary)`, `--cm-accent-hover` with `--cu-primary-hover`, and the 10 `--cm-accent-glow` references with `--cu-accent-subtle`. |
| GridViewSpec | None |

Forge must rename **before** it drops `_design_tokens.html`. Forge does not define `--cm-primary`, so its GridViewSpec components currently render in GridViewSpec's default orange (`#eb9a52` in dark) beside indigo chrome. The bridge removes that mismatch by setting `--cm-primary` as well.

ADR-0002 groups GridViewSpec with Commerce as using a pale `--cm-accent`. The source shows GridViewSpec uses the vivid meaning. The ADR's decision is unaffected.
