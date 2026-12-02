import type { Layer } from '@deck.gl/core';

import { EMPTY_DECK_LAYERS } from '@/lib/portolano/deck/stableDeckLayers';

/** One named registration into `DeckLayers`. */
export type DeckLayerSlot = {
  layers: Layer[];
  /** Lower values render under higher values. Default `0`. */
  order: number;
  /**
   * Paint order within `order`. Higher values paint later.
   * A slot is removed and re-added when its layers change, so this
   * sort key — not Map insertion — keeps strokes above a rebuilt fill.
   */
  stackIndex: number;
};

/**
 * Sorts slots by `order`, then `stackIndex`, then flattens into one deck.gl
 * layer list. Equal keys keep Map insertion order.
 * Returns the shared empty array when there are no layers (stable reference).
 */
export function mergeDeckLayerSlots(slots: ReadonlyMap<string, DeckLayerSlot>): Layer[] {
  const merged = Array.from(slots.values())
    .sort((a, b) => a.order - b.order || a.stackIndex - b.stackIndex)
    .flatMap((slot) => slot.layers);

  return merged.length === 0 ? EMPTY_DECK_LAYERS : merged;
}
