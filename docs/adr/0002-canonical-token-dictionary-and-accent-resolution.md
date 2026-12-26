# ADR-0002: Canonical Token Dictionary and `--cm-accent` Conflict Resolution

- **Status**: Accepted
- **Date**: 2026-12-26

## Context

Existing repositories assign conflicting meanings to the same CSS variable name:
- In **Forge**, `--cm-accent` is the primary vivid brand color.
- In **Commerce** and **grid-view-spec**, `--cm-accent` is a pale selection/highlight background, while the vivid brand color is `--cm-primary`.
- In **KB**, Tailwind variables use `--primary`, `--yellow`, etc.

Migrating without resolving this collision would silently break contrast and visual hierarchy in Forge or Commerce.

## Decision

1. Adopt `--cu-*` as the canonical namespace for `contextunity-theme` dictionary tokens.
2. Separate vivid primary interactive color from pale highlight surface explicitly:
   - `--cu-primary` (and `--cu-primary-hover`, `--cu-primary-fg`) = vivid primary interactive/brand color.
   - `--cu-accent-subtle` (or `--cu-highlight-bg`) = pale selection/highlight background.
3. Do **not** define an ambiguous `--cu-accent` without a role suffix (`-subtle` / `-bg` / `-fg`).
4. Provide explicit compatibility bridges (`src/bridges/gridviewspec.css`, `src/bridges/tailwind.css`) that map legacy `--cm-*` and Tailwind variables to `--cu-*` during migration.
5. Standardize the localStorage key for light/dark mode to `cu-theme` (migrating `cm-theme` in Commerce with a one-time fallback read).

## Consequences

- **Positive**: Eliminates the Forge vs. Commerce `--cm-accent` ambiguity permanently.
- **Positive**: Clear separation between ecosystem tokens (`--cu-*`) and GridViewSpec's standalone namespace (`--cm-*`).
- **Tradeoff**: Forge and Commerce need a one-time variable rename during their respective migration steps.
