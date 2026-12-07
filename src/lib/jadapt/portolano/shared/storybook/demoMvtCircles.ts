import type { Color } from '@deck.gl/core';

/**
 * Story-only fixture — not a portolano default.
 * Same-origin `/vector/data` path. Storybook and product Vite proxy via
 * `dev-proxy/proxy-table.ts` (copy a `*.example.ts` when the table is empty).
 */
export const DEMO_MVT_CIRCLE_TILE_JSON_URL = '/vector/data/healthsites.json';

export const DEMO_MVT_CIRCLE_ID_PROPERTY = 'osm_id';

export const DEMO_MVT_CIRCLE_RADIUS_METERS = 300;

export const DEMO_MVT_CIRCLE_FILL_COLOR: Color = [114, 223, 218, 255];

export const DEMO_MVT_CIRCLE_LINE_COLOR: Color = [255, 255, 255, 255];

export const DEMO_MVT_CIRCLE_VIEW = {
  initialViewState: {
    longitude: 36.8,
    latitude: -1.28,
    zoom: 10,
  },
} as const;

/** Shared story props — larger pixel clamp than the production default. */
export const DEMO_MVT_CIRCLE_LAYER = {
  data: DEMO_MVT_CIRCLE_TILE_JSON_URL,
  fillColor: DEMO_MVT_CIRCLE_FILL_COLOR,
  lineColor: DEMO_MVT_CIRCLE_LINE_COLOR,
  idProperty: DEMO_MVT_CIRCLE_ID_PROPERTY,
  radiusMeters: DEMO_MVT_CIRCLE_RADIUS_METERS,
  radiusMinPixels: 8,
  radiusMaxPixels: 12,
};

/** Story-only cyan halo — matches global asset emphasis. */
export const DEMO_MVT_EMPHASIS_HALO_COLOR = [0, 255, 255, 127] as const;
