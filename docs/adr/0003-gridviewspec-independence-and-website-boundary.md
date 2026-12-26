# ADR-0003: GridViewSpec Independence and `contextunity-website` / `gridviewspec-demo` Boundary

- **Status**: Accepted
- **Date**: 2026-12-26

## Context

Two boundary questions arise when adopting `contextunity-theme`:
1. **`grid-view-spec` and `gridviewspec-demo`**: `grid-view-spec` is a reusable library intended for external users outside ContextUnity. Should it depend on `contextunity-theme`?
2. **`contextunity-website`**: Marketing/documentation website for ContextUnity. Should it migrate to `contextunity-theme` tokens?

## Decision

1. **`grid-view-spec` stays 100% standalone**:
   - It MUST NOT depend on `contextunity-theme`.
   - It ships its own minimal, neutral default styles using its own `--cm-*` custom properties.
   - External users can override `--cm-*` directly with any design system.
   - Inside ContextUnity apps (Commerce, ERP, Forge, KB), `contextunity-theme` loads **after** `gridviewspec.css` and maps `--cm-*` → `--cu-*` via `src/bridges/gridviewspec.css`, giving ContextUnity apps `contextunity-theme` styling by default without coupling `grid-view-spec`.
2. **`gridviewspec-demo` stays decoupled**:
   - Uses `grid-view-spec`'s built-in standalone defaults to prove it works out of the box.
   - May optionally include a theme switcher demo showing how external token overrides (including `contextunity-theme`) skin GridViewSpec.
3. **`contextunity-website` consumes `contextunity-theme` selectively**:
   - Uses the pure CSS token layer (`src/tokens/` + `src/themes/`) for brand colors, surfaces, typography colors, and light/dark switcher consistency.
   - Keeps marketing-specific layout, hero gradients, and typography scale local to `contextunity-website` so marketing design iterations do not bloat the application token dictionary.

## Consequences

- **Positive**: `grid-view-spec` remains zero-dependency and drop-in for external adopters.
- **Positive**: ContextUnity apps get unified GridViewSpec styling automatically via CSS cascade + bridge.
- **Positive**: `contextunity-website` shares brand palette and dark mode without forcing marketing tokens into ERP/Commerce.
