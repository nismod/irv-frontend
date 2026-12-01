# playfair

Charts, scales, legends, and figure helpers — encoding and presentation for data
graphics (visx). Lives under `src/lib/jadapt/playfair`; import as `@/lib/playfair/...`.

## Owns

- Chart primitives and shared chart chrome
- Scale specs, domains, ramps, and ticks
- Legend layouts (continuous and qualitative)
- Number/format helpers and figure surfaces
- Design tokens under `--play-*`

## Layout

```
playfair/
  charts/         # band, line, tooltip, theme, …
  scales/         # domain, engine, ramps, ticks, …
  legend/         # continuous, qualitative
  format/
  figure/
  styles/         # tokens.css (imported via jadapt.css)
```

## Constraints

- Encoding and presentation only — no session, URL, or map engine
- Must not import app routes or product map/session code
- May rely on shared type/space roles via CSS variables from mukhda
- Components consume `--play-*` client tokens only

## Stack

Depends on mukhda for shared UI language. Consumed later by product routes when
charts move off Vega. Tokens load through the island stylesheet `jadapt.css`.

## Develop

Storybook from the repo root (`npm run storybook`) — sidebar group `playfair`.

Colocated unit tests use Vitest (`*.test.ts`):

```bash
npx vitest run src/lib/jadapt/playfair
```
