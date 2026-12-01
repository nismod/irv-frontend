import type { PickingInfo } from '@deck.gl/core';

import type {
  FeaturePick,
  FeatureRefResolver,
  RasterPick,
} from '@/lib/portolano/interaction/featurePickTypes';
import { lookupDeckLayerRootId } from '@/lib/portolano/interaction/lookupDeckLayerRootId';
import { readRasterPickColor } from '@/lib/portolano/interaction/readRasterPickColor';
import { resolveExclusiveFeaturePick } from '@/lib/portolano/interaction/resolveExclusiveFeaturePick';

/**
 * Exclusive feature pick plus stacked raster pixels. No pointer — the caller
 * owns CSS pixels.
 */
export type DeckHoverHits = {
  exclusivePick: FeaturePick | null;
  additiveRasters: readonly RasterPick[];
};

export const EMPTY_DECK_HOVER_HITS: DeckHoverHits = {
  exclusivePick: null,
  additiveRasters: [],
};

export type CollectDeckHoverHitsOptions = {
  exclusiveLayerIds: ReadonlySet<string>;
  resolversByLayerId: ReadonlyMap<string, FeatureRefResolver>;
  additiveRasterLayerIds: ReadonlySet<string>;
};

/**
 * Walks deck picking infos in pick order (top first).
 * Exclusive is the first exclusive-layer hit only — a resolver miss does not
 * fall through to a lower exclusive layer. Rasters stack; first pixel per
 * layer. No pointer and no session write.
 */
export function collectDeckHoverHits(
  infos: readonly PickingInfo[],
  { exclusiveLayerIds, resolversByLayerId, additiveRasterLayerIds }: CollectDeckHoverHitsOptions,
): DeckHoverHits {
  let exclusivePick: FeaturePick | null = null;
  let exclusiveResolved = false;
  const additiveRasters: RasterPick[] = [];
  const seenRasterIds = new Set<string>();

  for (const info of infos) {
    if (!info.layer) {
      continue;
    }

    const rootId = lookupDeckLayerRootId(info.layer.id);

    if (!exclusiveResolved && exclusiveLayerIds.has(rootId)) {
      exclusivePick = resolveExclusiveFeaturePick(info, exclusiveLayerIds, resolversByLayerId);
      exclusiveResolved = true;
    }

    if (!additiveRasterLayerIds.has(rootId) || seenRasterIds.has(rootId)) {
      continue;
    }

    const color = readRasterPickColor(info);
    if (!color) {
      continue;
    }

    seenRasterIds.add(rootId);
    additiveRasters.push({ layerId: rootId, color });
  }

  return { exclusivePick, additiveRasters };
}

/** True when collected hits include an exclusive feature or an opaque raster sample. */
export function hasDeckHoverHit(hits: DeckHoverHits): boolean {
  return hits.exclusivePick != null || hits.additiveRasters.length > 0;
}
