import { TileLayer } from '@deck.gl/geo-layers';
import { BitmapLayer } from '@deck.gl/layers';

import { loadRasterTile } from '@/lib/portolano/layers/raster/loadRasterTile';
import { tileBoundsToBitmapBounds } from '@/lib/portolano/layers/raster/tileBounds';

export type RasterTileMagnification = 'linear' | 'nearest';

/** White treated as transparent — typical nodata in XYZ PNG tiles. */
export const RASTER_TILE_TRANSPARENT_COLOR = [255, 255, 255, 0] as const;

export type CreateRasterTileLayerProps = {
  /** Deck slot / tile layer id. */
  id: string;
  /** Tile URL template with `{z}`, `{x}`, `{y}` placeholders. */
  data: string;
  minZoom?: number;
  maxZoom?: number;
  /** RGBA treated as transparent in the tile PNG. */
  transparentColor?: [number, number, number, number];
  opacity?: number;
  /** Texture magnification. `nearest` avoids smear at tile edges. */
  magnification?: RasterTileMagnification;
  /** When true, the tile layer is pickable. */
  pickable?: boolean;
};

/**
 * Tiled PNG raster: TileLayer loads `{z}/{x}/{y}` URLs; each tile draws via
 * BitmapLayer. `tileSize` is 512 — MapLibre interleaved convention; do not
 * use 256.
 */
export function createRasterTileLayer({
  id,
  data,
  minZoom = 0,
  maxZoom = 14,
  transparentColor = [...RASTER_TILE_TRANSPARENT_COLOR],
  opacity = 1,
  magnification = 'linear',
  pickable = true,
}: CreateRasterTileLayerProps): TileLayer<ImageBitmap> {
  const useNearest = magnification === 'nearest';

  return new TileLayer<ImageBitmap>({
    id,
    data,
    minZoom,
    maxZoom,
    pickable,
    tileSize: 512,
    refinementStrategy: 'no-overlap',
    getTileData: (tileLoadProps) =>
      loadRasterTile({
        url: tileLoadProps.url,
        signal: tileLoadProps.signal,
      }),
    renderSubLayers: (subLayerProps) => {
      const image = subLayerProps.data;
      if (!image) {
        return null;
      }

      // Interleaved MapLibreOverlay only draws layers whose beforeId matches
      // the group. TileLayer's clone gets beforeId from DeckLayers; bitmaps
      // must copy it or they never paint.
      const beforeId = (subLayerProps as { beforeId?: string }).beforeId;

      return new BitmapLayer({
        id: `${subLayerProps.id}-bitmap`,
        image,
        bounds: tileBoundsToBitmapBounds(subLayerProps.tile.bbox),
        pickable,
        opacity,
        transparentColor,
        beforeId,
        ...(useNearest ? { textureParameters: { magFilter: 'nearest' as const } } : {}),
      });
    },
  });
}
