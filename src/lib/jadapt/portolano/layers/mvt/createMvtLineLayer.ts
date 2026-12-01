import type { Color } from '@deck.gl/core';
import { MVTLayer } from '@deck.gl/geo-layers';

import { mvtRgbaTuple } from '@/lib/portolano/layers/mvt/mvtColor';
import { renderMvtTileWithEmphasis } from '@/lib/portolano/layers/mvt/mvtFeatureOverlay';
import { mvtLineWidthProps } from '@/lib/portolano/layers/mvt/mvtLineWidth';

/** Default line stroke RGBA for MVT line layers. */
export const MVT_LINE_COLOR: Color = [100, 100, 100, 255];

export type CreateMvtLineLayerProps = {
  /** Deck slot / MVT layer id. */
  id: string;
  /** TileJSON URL or `{z}/{x}/{y}` MVT template. Caller-owned — no dataset catalogue. */
  data: string;
  lineColor: Color;
  /** When true, the tile layer is pickable. */
  pickable?: boolean;
  /** Property used as `FeaturePick.featureId` and MVT `uniqueIdProperty`. */
  idProperty?: string;
  /** Geographic stroke width. Clamped on screen by min/max pixels. */
  widthMeters?: number;
  widthMinPixels?: number;
  widthMaxPixels?: number;
};

/**
 * Tiled MVT lines: MVTLayer loads TileJSON / `{z}/{x}/{y}` tiles; each tile
 * draws a base GeoJsonLayer. Hover/selection emphasis is applied by the React
 * layer via `clone()` so the tile cache survives pointer moves.
 * `binary` is false so pick objects stay GeoJSON Features. Copy `beforeId`
 * onto each GeoJsonLayer — interleaved overlay only draws layers whose
 * beforeId matches the group.
 */
export function createMvtLineLayer({
  id,
  data,
  lineColor = MVT_LINE_COLOR,
  pickable = true,
  idProperty = 'id',
  widthMeters,
  widthMinPixels,
  widthMaxPixels,
}: CreateMvtLineLayerProps): MVTLayer {
  const lineRgba = mvtRgbaTuple(lineColor);
  const width = mvtLineWidthProps({
    widthMeters,
    widthMinPixels,
    widthMaxPixels,
  });

  return new MVTLayer({
    id,
    data,
    binary: false,
    pickable,
    autoHighlight: false,
    refinementStrategy: 'best-available',
    filled: false,
    stroked: true,
    getLineColor: lineRgba,
    uniqueIdProperty: idProperty,
    ...width,
    renderSubLayers: (tileProps) =>
      renderMvtTileWithEmphasis(tileProps as Record<string, unknown>, {
        pickable,
        idProperty,
      }),
  });
}
