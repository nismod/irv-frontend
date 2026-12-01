import type { Color } from '@deck.gl/core';
import { GeoJsonLayer } from '@deck.gl/layers';
import type { Feature, FeatureCollection } from 'geojson';

import { CHOROPLETH_SELECTION_OUTLINE_ON_LIGHT } from '@/lib/portolano/layers/choropleth/choroplethOutlineStyles';
import {
  listChoroplethFeatures,
  type ChoroplethBoundaries,
} from '@/lib/portolano/layers/choropleth/choroplethTypes';

export type CreateChoroplethHighlightLayerProps = {
  id: string;
  boundaries: ChoroplethBoundaries;
  featureId: string;
  getFeatureId: (feature: Feature) => string;
  getLineColor?: Color;
  getLineWidth?: number;
  lineWidthMinPixels?: number;
};

/**
 * Stroked outline for a single feature. Returns null when the id is not found.
 * Defaults to the light-UI selection preset; callers should pass colours from
 * `choroplethOutlineStylesForUiChroma` for dark theme. Interleaved stacking
 * under labels is applied by `DeckLayers` `beforeId`.
 */
export function createChoroplethHighlightLayer({
  id,
  boundaries,
  featureId,
  getFeatureId,
  getLineColor = CHOROPLETH_SELECTION_OUTLINE_ON_LIGHT.getLineColor,
  getLineWidth = CHOROPLETH_SELECTION_OUTLINE_ON_LIGHT.getLineWidth,
  lineWidthMinPixels = CHOROPLETH_SELECTION_OUTLINE_ON_LIGHT.lineWidthMinPixels,
}: CreateChoroplethHighlightLayerProps): GeoJsonLayer | null {
  const matched = listChoroplethFeatures(boundaries).find(
    (feature) => getFeatureId(feature) === featureId,
  );

  if (!matched) {
    return null;
  }

  const data: FeatureCollection = {
    type: 'FeatureCollection',
    features: [matched],
  };

  return new GeoJsonLayer({
    id,
    data,
    pickable: false,
    filled: false,
    stroked: true,
    extruded: false,
    lineWidthUnits: 'pixels',
    lineWidthMinPixels,
    lineJointRounded: true,
    getLineColor,
    getLineWidth,
  });
}
