# playfair

Charts, scales, legends, and figure helpers — encoding and presentation for data
graphics (visx). Lives under `src/lib/jadapt/playfair`; import as `@/lib/playfair/...`.

## Owns

- Chart primitives and shared chart chrome
- Scale specs, domains, ramps, and ticks
- Legends: encoding ramps/swatches and figure-panel keys (`legend/`)
- Number formatting (`createNumberFormatter`, `resolveFormatter` surface)
- Figure surfaces
- Design tokens under `--play-*`

## Formatting

Prefer `format/surface/resolveFormatter` when a display surface (legend,
tooltip, stat, …) should pick policy. `format/spec/createNumberFormatter`
builds a formatter from an explicit `NumberFormatSpec`. Chart-local helpers
under `charts/shared/format/` wrap that for axes and marks.

## Legends

Playfair is one charts / figures / **legends** toolkit. Encoding legends and
figure-panel keys both live under `legend/`.

| Path                  | Use                                                                                                                                          |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `legend/continuous/`  | Continuous encoding ramp (choropleth, etc.)                                                                                                  |
| `legend/qualitative/` | Qualitative encoding swatches                                                                                                                |
| `legend/shared/`      | Frame, title, status row                                                                                                                     |
| `legend/panel/`       | Figure-panel keys (Size, Mix, series, segments) — mount via `ChartSection` (body is `ChartFigure`, which owns the single `ChartLegend` wrap) |

Thin chart adapters (`DoughnutChartLegend`, `ContinuousLineChartLegend`) live
beside their chart families and project domain types onto `legend/panel`
generics. They are not catalogued alone in Storybook — demo them on the
chart's stories.

## Layout

```
playfair/
  charts/         # band, line, doughnut, brush, shared, theme, tooltip
  scales/         # domain, engine, ramps, ticks, …
  legend/         # continuous, qualitative, shared, panel
  format/         # createNumberFormatter + engines + resolveFormatter
  figure/
  styles/         # tokens.css (imported via jadapt.css)
```

## Constraints

- Encoding and presentation only — no session, URL, or map engine
- Must not import app routes or product map/session code
- May rely on shared type/space roles via CSS variables from mukhda
- Components consume `--play-*` client tokens only

## Stack

Depends on mukhda for shared UI language. Consumed by pawehe recipes and later
by product routes. Tokens load through the island stylesheet `jadapt.css`.

## Develop

Storybook from the repo root (`npm run storybook`) — sidebar group `playfair`.

Colocated unit tests use Vitest (`*.test.ts`):

```bash
npx vitest run src/lib/jadapt/playfair
```
