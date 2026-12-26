# ADR-0001: Standalone Zero-Logic CSS Package and Three-Layer Architecture

- **Status**: Accepted
- **Date**: 2026-12-26

## Context

Visual tokens and light/dark theme switchers are duplicated across `grid-view-spec`, Commerce (`cm-commerce-host.css`, `cm-theme`), Forge (`_design_tokens.html`, `cu-theme`), KB (`tailwind.css`), and ERP (`erp.css`).
ERP ADRs forbid importing Commerce or router code, so any shared theme cannot live inside Commerce or a product-specific package.

## Decision

1. Create a dedicated, neutral repository `contextunity-theme`.
2. Ship pure CSS (dictionary + themes + framework bridges) and a minimal pre-paint JS switcher as the canonical artifact, with an optional thin Django static/template wrapper.
3. Structure the package into three strict layers: **Dictionary**, **Themes**, **Bridges**.
4. Keep all UI components inside host applications.

## Consequences

- **Positive**: ERP, Commerce, KB, Forge, and static sites can all consume the same package without violating product-isolation ADRs.
- **Positive**: Pure CSS core works for non-Django consumers (static sites, Zola/HTML, JS frontends).
- **Tradeoff**: Requires versioning/release coordination across consumer repos when adding or deprecating tokens.
