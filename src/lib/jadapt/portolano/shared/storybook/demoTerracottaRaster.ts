import { buildTerracottaTileUrl } from '@/lib/portolano/layers/terracotta/buildTerracottaTileUrl';
import type { TerracottaColormapSpec } from '@/lib/portolano/layers/terracotta/terracottaTypes';

/**
 * Story-only fixture — not a portolano default.
 * Same-origin `/api/tiles` path. Storybook and product Vite proxy via
 * `dev-proxy/proxy-table.ts` (copy a `*.example.ts` when the table is empty).
 */
export const DEMO_TERRACOTTA_BASE_URL = '/api/tiles';

export const DEMO_TERRACOTTA_DATASET_PATH = 'population/2020';

export const DEMO_TERRACOTTA_COLORMAP = {
  kind: 'stretch',
  scheme: 'purd',
  range: [0, 10_000],
} as const satisfies TerracottaColormapSpec;

export const DEMO_TERRACOTTA_TILE_URL = buildTerracottaTileUrl({
  baseUrl: DEMO_TERRACOTTA_BASE_URL,
  datasetPath: DEMO_TERRACOTTA_DATASET_PATH,
  colormap: DEMO_TERRACOTTA_COLORMAP,
});

export const DEMO_TERRACOTTA_VIEW = {
  initialViewState: {
    longitude: -30,
    latitude: 30,
    zoom: 1.6,
  },
} as const;
