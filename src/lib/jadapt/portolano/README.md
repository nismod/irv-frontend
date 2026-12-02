# portolano

MapLibre + deck.gl map engine — viewport, layers, camera, and interaction as
controlled surfaces. Lives under `src/lib/jadapt/portolano`; import as
`@/lib/portolano/...`.

## Owns

- Map base and deck composition
- Layer helpers (choropleth, MVT, raster, terracotta)
- Camera, viewport padding _consumption_, and pointer interaction
- Shared map utilities and color helpers

## Layout

```
portolano/
  base/
  camera/
  deck/
  layers/         # choropleth, mvt, raster, terracotta
  interaction/
  viewport/
  color/
  shared/         # includes storybook demo hosts/data
```

## Constraints

- Controlled props and engine refs/context — no jotai, URL sync, or product registries
- Product-agnostic: no session or route coupling
- Consumes viewport padding; does not produce chrome/session padding
- Must not import app routes or product map/session code
- Prefer product `BaseMap` + `DeckLayers` for new work; a legacy `DeckGLOverlay`
  path remains for older demos

## Layers

Choropleth, MVT, and raster slots register collected hover via `useDeckHoverSlot`
when visible and pickable. Per-layer `onHover` / `onClick` stay available for
isolated demos that skip stage collected hits.

## Stack

Independent map runtime on MapLibre + modular `@deck.gl/*`. Light mukhda use for
cursor tooltips. Consumed by pawehe recipes and later by product routes.

## Develop

Storybook from the repo root (`npm run storybook`) — sidebar group `portolano`.
Storybook proxies `/api/tiles`, `/api/colormap`, and `/vector/data` to Global for
MVT/raster demos (`.storybook/main.ts` only). Product Vite uses a separate
optional `dev-proxy/proxy-table.ts` and is not wired from Storybook.
