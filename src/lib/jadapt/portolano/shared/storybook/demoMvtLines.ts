import type { Color } from '@deck.gl/core';

/**
 * Story-only fixture — not a portolano default.
 * Same-origin `/vector/data` path. Storybook and product Vite proxy via
 * `dev-proxy/proxy-table.ts` (copy a `*.example.ts` when the table is empty).
 */
export const DEMO_MVT_LINE_TILE_JSON_URL = '/vector/data/power_transmission.json';

export const DEMO_MVT_LINE_ID_PROPERTY = 'asset_id';

export const DEMO_MVT_LINE_WIDTH_METERS = 90;

export const DEMO_MVT_LINE_COLOR: Color = [236, 169, 38, 255];

export const DEMO_MVT_LINE_VIEW = {
  initialViewState: {
    longitude: 36.8,
    latitude: -1.28,
    zoom: 8,
  },
} as const;

/** Shared story props — wider pixel clamp than the production default. */
export const DEMO_MVT_LINE_LAYER = {
  data: DEMO_MVT_LINE_TILE_JSON_URL,
  lineColor: DEMO_MVT_LINE_COLOR,
  idProperty: DEMO_MVT_LINE_ID_PROPERTY,
  widthMeters: DEMO_MVT_LINE_WIDTH_METERS,
  widthMinPixels: 2,
  widthMaxPixels: 10,
};

/** Story-only cyan halo — matches global asset emphasis. */
export const DEMO_MVT_EMPHASIS_HALO_COLOR = [0, 255, 255, 127] as const;
