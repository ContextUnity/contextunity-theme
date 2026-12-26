# Architecture: `contextunity-theme`

`contextunity-theme` owns the visual contract shared by Commerce, ERP, KB and Forge: colour tokens, named light/dark themes, framework bridges, and the light/dark switcher. It ships CSS and one small script. It holds no components, no layout and no business logic.

**Status:** these documents are the contract to implement. The directories under `src/` are empty, and no host loads the package yet. Statements about sibling repositories describe their checked-in source as of 2026-12-26.

## Layers

| Layer | Path | Owns | Colour literals |
|---|---|---|---|
| Dictionary | `src/tokens/tokens.css` | Every `--cu-*` name, plus static geometry values | No |
| Themes | `src/themes/<name>.css` | A value for every themed token, in light and in dark | **Yes, only here** |
| Bridges | `src/bridges/*` | Mappings from a framework's names to `--cu-*` | No |
| Switcher | `src/switcher/switcher.js` | Light/dark resolution, persistence, root attributes | No |

```mermaid
flowchart TD
  subgraph PKG["contextunity-theme"]
    DICT["Dictionary: tokens.css"]
    THEMES["Base theme: graphite.css (+ host custom themes)"]
    SWITCH["Switcher: switcher.js"]
    BGVS["Bridge: gridviewspec.css"]
    BTW4["Bridge: tailwind.css (v4)"]
    BTW3["Bridge: tailwind-v3.preset.js"]
    THEMES -->|"assigns values to"| DICT
    SWITCH -->|"selects light or dark block"| THEMES
    BGVS -->|"reads --cu-*"| DICT
    BTW4 -->|"reads --cu-*"| DICT
    BTW3 -->|"reads --cu-*"| DICT
  end

  GVS["grid-view-spec: standalone --cm-* defaults"]
  BGVS -.->|"overrides --cm-* by cascade"| GVS

  COM["Commerce"] --> BTW4
  COM --> BGVS
  ERP["ERP"] --> BGVS
  FORGE["Forge"] --> BGVS
  KB["KB"] --> BTW3
  WEB["contextunity-website"] -->|"tokens, theme, switcher"| DICT
  DEMO["grid-view-spec-demo"] --> GVS
```

Solid arrows are load-time dependencies. The dotted arrow is a cascade override only: neither `grid-view-spec` nor this package imports the other.

## Rules that shape everything else

1. `data-theme` names the **palette** (`graphite` by default, or any host-supplied custom theme). `data-color-scheme` holds the **mode** (`light`, `dark`). The hosts currently put the mode in `data-theme`.
2. `<html>` also carries the class `dark` in dark mode. GridViewSpec's CSS and JavaScript, and Commerce's Tailwind variant, need it.
3. Stylesheets load in the order Tailwind → GridViewSpec → theme → bridge → host.
4. There is no `--cu-accent`. That word has four incompatible meanings across the sibling repositories.

## Documents

| Document | Read it for |
|---|---|
| [Token dictionary](token-dictionary.md) | Every `--cu-*` token, Graphite values, the cross-repo mapping table, the `--cm-accent` resolution |
| [Themes and switcher](themes-and-switcher.md) | Theme file format, HTML attributes, pre-paint lifecycle, `cm-theme` import |
| [Bridges and cascade](bridges-and-cascade.md) | Load order, bridge contents, packaging, per-host adoption, website and demo boundaries |
| [Invariants and verification](invariants-and-verification.md) | The enforceable rules, `.acdd/lint/*.yaml` specs, and the test that proves each one |

The decisions behind these documents are in the [ADR index](../adr/README.md).
