import type { Color } from '@deck.gl/core';
import type { Feature, FeatureCollection } from 'geojson';

/** Polygon boundaries for a choropleth fill layer. */
export type ChoroplethBoundaries = FeatureCollection | Feature[];

/**
 * Caller-supplied fill encoding. Portolano does not own scales — pass colours
 * from the caller via `getFillColor`.
 *
 * Joined values already rebuild the layer. Put scale keys in `updateTriggers`
 * when the same value should paint a different colour.
 */
export type ChoroplethFillPolicy = {
  getFillColor: (feature: Feature, value: number | null) => Color;
  /** Values that invalidate deck.gl fill-color attributes when changed. */
  updateTriggers?: readonly unknown[];
};

/** Features from either a FeatureCollection or a bare Feature array. */
export function listChoroplethFeatures(boundaries: ChoroplethBoundaries): Feature[] {
  return Array.isArray(boundaries) ? boundaries : boundaries.features;
}
