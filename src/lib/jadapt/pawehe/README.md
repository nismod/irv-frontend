# pawehe

Integration layer for spatial dashboards — session, URL sync, stage joins, and
recipes that compose mukhda, playfair, and portolano.

Import as `@/lib/pawehe/...` (resolves to this island folder).

## Owns

- Jotai session and drawer/URL sync (react-router search params)
- Stage composition (`PaweheStage` and related joins)
- Map padding production and dashboard map controls
- Choropleth and terracotta product recipes
- Hold-while-pending recipes (`loading/`) for same-domain fetch frames
- Encoding status copy (`legend/`)
- Supporting flows (injectable geocode, hover, selection)
- Design tokens under `--paw-*` where product shell tuning diverges
- Opaque pane chrome defaults are store-scoped (isolated Storybook providers)

## Layout

```
pawehe/
  session/
  stage/
  controls/
  choropleth/     # includes readiness + paint hold
  loading/        # useHeldWhilePending
  legend/         # encoding status copy + LegendEncodingStatus
  terracotta/
  geocode/
  hover/
  selection/
  styles/         # tokens.css
```

## Constraints

- May import mukhda, playfair, and portolano — not the reverse
- Owns session state and URL contracts; routes stay thin (registries, copy, data URLs)
- Do not reimplement shell geometry already provided by mukhda stage-dashboard
- Components consume `--paw-*` (and boundary maps into `--muk-*` where composition requires it)
- Requires a parent react-router and a TanStack `QueryClient` (app root or Storybook preview)
- `PaweheProvider` is jotai-only; pass `createPaweheStore()` in stories for isolation
- Place search requires an injected `search` / `searchPlaces` fn — pass the
  Nominatim `searchPlaces` adapter, a product proxy, or a story mock

## Stack

```
mukhda ← playfair
mukhda ← portolano
         ↖ ↙
        pawehe → app routes
```

## Develop

Review in Storybook (`pawehe` sidebar group): `npm run storybook`

`StageTerracottaLegend` Stretch needs `ARM_MAP_DEMO_ORIGIN` (same tile proxy as
portolano).
