import type { Color } from '@deck.gl/core';
import type { Feature, FeatureCollection } from 'geojson';

import type { ChoroplethFillPolicy } from '@/lib/portolano/layers/choropleth/choroplethTypes';

/**
 * Story-only fixture — tiny abstract polygons + table rows.
 * Not product boundary data.
 */

export type DemoChoroplethRow = {
  id: string;
  label: string;
  value: number | null;
};

function square(
  id: string,
  label: string,
  west: number,
  south: number,
  east: number,
  north: number,
): Feature {
  return {
    type: 'Feature',
    properties: { id, label },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [west, south],
          [east, south],
          [east, north],
          [west, north],
          [west, south],
        ],
      ],
    },
  };
}

/** Four cells around (37, 0) for framed demos. */
export const DEMO_CHOROPLETH_BOUNDARIES: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    square('nw', 'North-west', 36.2, 0.2, 37.0, 1.0),
    square('ne', 'North-east', 37.0, 0.2, 37.8, 1.0),
    square('sw', 'South-west', 36.2, -0.6, 37.0, 0.2),
    square('se', 'South-east', 37.0, -0.6, 37.8, 0.2),
  ],
};

export const DEMO_CHOROPLETH_ROWS: DemoChoroplethRow[] = [
  { id: 'nw', label: 'North-west', value: 12 },
  { id: 'ne', label: 'North-east', value: 48 },
  { id: 'sw', label: 'South-west', value: 31 },
  { id: 'se', label: 'South-east', value: null },
];

export const DEMO_CHOROPLETH_FEATURE_IDS = DEMO_CHOROPLETH_ROWS.map((row) => row.id);

const RAMP: Color[] = [
  [147, 197, 253, 230],
  [59, 130, 246, 230],
  [37, 99, 235, 240],
  [29, 78, 216, 245],
];

const NO_DATA: Color = [180, 180, 180, 220];

/** Story-local quantized blues — not a shared scale. */
export const demoChoroplethFillPolicy: ChoroplethFillPolicy = {
  getFillColor: (_feature, value) => {
    if (value == null) {
      return NO_DATA;
    }
    if (value < 20) {
      return RAMP[0];
    }
    if (value < 35) {
      return RAMP[1];
    }
    if (value < 45) {
      return RAMP[2];
    }
    return RAMP[3];
  },
};

export function getDemoChoroplethFeatureId(feature: Feature): string {
  return String(feature.properties?.id ?? '');
}
