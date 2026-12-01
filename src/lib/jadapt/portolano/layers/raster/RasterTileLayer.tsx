import { useDeckHoverSlot, useDeckLayerSlot } from '@/lib/portolano/deck/DeckLayers';
import { EMPTY_DECK_LAYERS } from '@/lib/portolano/deck/stableDeckLayers';
import { useStableDeckLayers } from '@/lib/portolano/deck/useStableDeckLayers';
import {
  createRasterTileLayer,
  RASTER_TILE_TRANSPARENT_COLOR,
  type CreateRasterTileLayerProps,
} from '@/lib/portolano/layers/raster/createRasterTileLayer';

/** Rasters are always additive samples — they cannot resolve a feature id. */
const ADDITIVE_RASTER_HOVER = { additive: true } as const;

export type RasterTileLayerProps = CreateRasterTileLayerProps & {
  /** When false, clears the slot. Default `true`. */
  visible?: boolean;
  /** Slot order among sibling deck registrations. Default `0`. */
  order?: number;
};

/**
 * Tiled PNG raster on `DeckLayers`.
 *
 * Registers as an additive hover participant when visible and pickable —
 * rasters stack; they do not displace an exclusive feature pick. Failed tiles
 * fail-soft to a transparent placeholder.
 *
 * Mount under `BaseMap` → `DeckLayers`. Pass `beforeId` on `DeckLayers` from
 * `resolveBundledStyle`.
 */
export function RasterTileLayer({
  id,
  data,
  visible = true,
  minZoom = 0,
  maxZoom = 14,
  transparentColor = [...RASTER_TILE_TRANSPARENT_COLOR],
  opacity = 1,
  magnification = 'linear',
  pickable = true,
  order = 0,
}: RasterTileLayerProps): null {
  const revision = !visible
    ? ''
    : [
        id,
        data,
        minZoom,
        maxZoom,
        transparentColor.join(','),
        opacity,
        magnification,
        pickable ? '1' : '0',
      ].join('|');

  const layers = useStableDeckLayers(revision, () => {
    if (!visible) {
      return EMPTY_DECK_LAYERS;
    }

    return [
      createRasterTileLayer({
        id,
        data,
        minZoom,
        maxZoom,
        transparentColor,
        opacity,
        magnification,
        pickable,
      }),
    ];
  });

  useDeckLayerSlot(id, layers, { order });
  useDeckHoverSlot(id, visible && pickable ? ADDITIVE_RASTER_HOVER : null);
  return null;
}
