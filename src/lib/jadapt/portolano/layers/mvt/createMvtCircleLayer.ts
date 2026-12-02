import type { Color } from '@deck.gl/core';
import { MVTLayer } from '@deck.gl/geo-layers';

import { mvtCircleRadiusProps } from '@/lib/portolano/layers/mvt/mvtCircleRadius';
import { mvtRgbaTuple } from '@/lib/portolano/layers/mvt/mvtColor';
import { renderMvtTileWithEmphasis } from '@/lib/portolano/layers/mvt/mvtFeatureOverlay';

/** Default circle outline RGBA for MVT circle layers. */
export const MVT_CIRCLE_LINE_COLOR: Color = [100, 100, 100, 255];

export type CreateMvtCircleLayerProps = {
  /** Deck slot / MVT layer id. */
  id: string;
  /** TileJSON URL or `{z}/{x}/{y}` MVT template. Caller-owned — no dataset catalogue. */
  data: string;
  fillColor: Color;
  lineColor?: Color;
  /** When true, the tile layer is pickable. */
  pickable?: boolean;
  /** Property used as `FeaturePick.featureId` and MVT `uniqueIdProperty`. */
  idProperty?: string;
  /** Geographic point size. Clamped on screen by min/max pixels. */
  radiusMeters?: number;
  radiusMinPixels?: number;
  radiusMaxPixels?: number;
};

/**
 * Tiled MVT circles: MVTLayer loads TileJSON / `{z}/{x}/{y}` tiles; each tile
 * draws a base GeoJsonLayer. Hover/selection emphasis is applied by the React
 * layer via `clone()` so the tile cache survives pointer moves.
 * `binary` is false so pick objects stay GeoJSON Features. Copy `beforeId`
 * onto each GeoJsonLayer — interleaved overlay only draws layers whose
 * beforeId matches the group.
 */
export function createMvtCircleLayer({
  id,
  data,
  fillColor,
  lineColor = MVT_CIRCLE_LINE_COLOR,
  pickable = true,
  idProperty = 'id',
  radiusMeters,
  radiusMinPixels,
  radiusMaxPixels,
}: CreateMvtCircleLayerProps): MVTLayer {
  const fillRgba = mvtRgbaTuple(fillColor);
  const lineRgba = mvtRgbaTuple(lineColor);
  const radius = mvtCircleRadiusProps({
    radiusMeters,
    radiusMinPixels,
    radiusMaxPixels,
  });

  return new MVTLayer({
    id,
    data,
    binary: false,
    pickable,
    autoHighlight: false,
    refinementStrategy: 'best-available',
    filled: true,
    getFillColor: fillRgba,
    stroked: true,
    getLineColor: lineRgba,
    // Keep a 1px ring visible at all zooms (meter width alone can go subpixel).
    lineWidthMinPixels: 1,
    uniqueIdProperty: idProperty,
    ...radius,
    renderSubLayers: (tileProps) =>
      renderMvtTileWithEmphasis(tileProps as Record<string, unknown>, {
        pickable,
        idProperty,
      }),
  });
}
