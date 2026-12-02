# playfair

Charts, scales, legends, and figure helpers — encoding and presentation for data
graphics (visx). Lives under `src/lib/jadapt/playfair`; import as `@/lib/playfair/...`.

## Owns

- Chart primitives and shared chart chrome
- Scale specs, domains, ramps, and ticks
- Two legend kinds (see below)
- Number formatting via `createNumberFormatter`
- Figure surfaces
- Design tokens under `--play-*`

## Formatting

Use `format/spec/createNumberFormatter` as the single public formatting entry.
Chart-local helpers under `charts/shared/format/` wrap that for axes/bars.

## Legends

| Path             | Use                                                                       |
| ---------------- | ------------------------------------------------------------------------- |
| `legend/`        | Map / stage encoding (continuous ramp, qualitative swatches)              |
| `charts/legend/` | Chart-panel keys (Mix, doughnut, stacked, size) — mount via `ChartFigure` |

## Layout

```
playfair/
  charts/         # band, line, tooltip, charts/legend, …
  scales/         # domain, engine, ramps, ticks, …
  legend/         # continuous, qualitative (map/stage)
  format/         # createNumberFormatter + engines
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
