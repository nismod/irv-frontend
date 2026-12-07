import type { CollectDeckHoverHitsOptions } from '@/lib/portolano/interaction/collectDeckHoverHits';
import type { FeatureRefResolver } from '@/lib/portolano/interaction/featurePickTypes';

/** Exclusive feature resolver, or an additive raster slot. */
export type DeckHoverParticipation = { exclusive: FeatureRefResolver } | { additive: true };

/**
 * Merges registered hover slots into collector options.
 * Last registration for an id wins. Callers must not list the same id as
 * both exclusive and additive.
 */
export function hoverParticipationFromSlots(
  slots: ReadonlyMap<string, DeckHoverParticipation>,
): CollectDeckHoverHitsOptions {
  const exclusiveLayerIds = new Set<string>();
  const additiveRasterLayerIds = new Set<string>();
  const resolversByLayerId = new Map<string, FeatureRefResolver>();

  for (const [id, participation] of slots) {
    if ('exclusive' in participation) {
      exclusiveLayerIds.add(id);
      resolversByLayerId.set(id, participation.exclusive);
      continue;
    }

    additiveRasterLayerIds.add(id);
  }

  return {
    exclusiveLayerIds,
    resolversByLayerId,
    additiveRasterLayerIds,
  };
}
