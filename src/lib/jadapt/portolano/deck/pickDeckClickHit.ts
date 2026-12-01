import type { PickingInfo } from '@deck.gl/core';

import { DEFAULT_DECK_PICKING_RADIUS } from '@/lib/portolano/deck/DeckOverlay';
import {
  isValidDeckPointer,
  type DeckHoverPickOverlay,
} from '@/lib/portolano/deck/pickDeckHoverHits';
import { collectDeckClickHit } from '@/lib/portolano/interaction/collectDeckClickHit';
import type { CollectDeckHoverHitsOptions } from '@/lib/portolano/interaction/collectDeckHoverHits';
import type { FeatureClickHit } from '@/lib/portolano/interaction/featurePickTypes';

/**
 * Pin from the click deck already resolved.
 * A choropleth polygon or an MVT circle is used as-is.
 * A second query runs only when that hit is not pinnable — a raster on top,
 * or a miss beside a small circle — and then only against pinnable layers.
 */
export function pickDeckClickHit(
  overlay: DeckHoverPickOverlay | null,
  info: PickingInfo,
  options: Pick<CollectDeckHoverHitsOptions, 'exclusiveLayerIds' | 'resolversByLayerId'>,
  pickingRadius: number = DEFAULT_DECK_PICKING_RADIUS,
): FeatureClickHit | null {
  if (!overlay || !isValidDeckPointer(info)) {
    return null;
  }

  if (options.exclusiveLayerIds.size === 0) {
    return null;
  }

  const direct = collectDeckClickHit([info], options);
  if (direct) {
    return direct;
  }

  const infos = overlay.pickMultipleObjects({
    x: info.x,
    y: info.y,
    radius: pickingRadius,
    layerIds: [...options.exclusiveLayerIds],
  });

  return collectDeckClickHit(infos, options);
}
