import type { PickingInfo } from '@deck.gl/core';

import { DEFAULT_DECK_PICKING_RADIUS } from '@/lib/portolano/deck/DeckOverlay';
import {
  collectDeckHoverHits,
  EMPTY_DECK_HOVER_HITS,
  type CollectDeckHoverHitsOptions,
  type DeckHoverHits,
} from '@/lib/portolano/interaction/collectDeckHoverHits';

/** CSS pixels on the stage. */
export type PointerPixels = {
  left: number;
  top: number;
};

/** Overlay surface used for multi-hit hover. Tests duck-type this. */
export type DeckHoverPickOverlay = {
  pickMultipleObjects: (options: {
    x: number;
    y: number;
    radius: number;
    layerIds?: string[];
  }) => PickingInfo[];
};

export type PickDeckHoverHitsResult = {
  hits: DeckHoverHits;
  pointer: PointerPixels | null;
};

export function isValidDeckPointer(
  info: PickingInfo,
): info is PickingInfo & { x: number; y: number } {
  return typeof info.x === 'number' && typeof info.y === 'number' && info.x >= 0 && info.y >= 0;
}

/** Event pick can have the top exclusive object when multi-pick returns []. */
export function seedDeckPickInfos(info: PickingInfo, infos: PickingInfo[]): PickingInfo[] {
  return info.layer && !infos.some((hit) => hit.layer === info.layer) ? [info, ...infos] : infos;
}

/**
 * Overlay multi-pick at the pointer, then `collectDeckHoverHits`.
 * Missing overlay or an invalid pointer returns empty hits and `pointer: null`.
 * A valid pointer with no participating layers still returns that pointer so
 * the caller can clear.
 */
export function pickDeckHoverHits(
  overlay: DeckHoverPickOverlay | null,
  info: PickingInfo,
  options: CollectDeckHoverHitsOptions,
  pickingRadius: number = DEFAULT_DECK_PICKING_RADIUS,
): PickDeckHoverHitsResult {
  if (!overlay || !isValidDeckPointer(info)) {
    return { hits: EMPTY_DECK_HOVER_HITS, pointer: null };
  }

  const pointer = { left: info.x, top: info.y };
  const layerIds = [...options.exclusiveLayerIds, ...options.additiveRasterLayerIds];

  if (layerIds.length === 0) {
    return { hits: EMPTY_DECK_HOVER_HITS, pointer };
  }

  const infos = overlay.pickMultipleObjects({
    x: info.x,
    y: info.y,
    radius: pickingRadius,
    layerIds,
  });

  const seeded = seedDeckPickInfos(info, infos);

  return {
    hits: collectDeckHoverHits(seeded, options),
    pointer,
  };
}
