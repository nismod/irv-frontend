import type { PickingInfo } from '@deck.gl/core';

import type {
  FeatureClickHit,
  FeatureRefResolver,
} from '@/lib/portolano/interaction/featurePickTypes';
import { lookupDeckLayerRootId } from '@/lib/portolano/interaction/lookupDeckLayerRootId';
import { readFeaturePropertiesSnapshot } from '@/lib/portolano/interaction/readFeaturePropertiesSnapshot';
import { resolveExclusiveFeaturePick } from '@/lib/portolano/interaction/resolveExclusiveFeaturePick';

export type CollectDeckClickHitOptions = {
  exclusiveLayerIds: ReadonlySet<string>;
  resolversByLayerId: ReadonlyMap<string, FeatureRefResolver>;
};

/**
 * First exclusive-layer hit in pick order (top first) → pin, or null.
 * A resolver miss does not fall through. Raster-only and empty lists miss.
 */
export function collectDeckClickHit(
  infos: readonly PickingInfo[],
  { exclusiveLayerIds, resolversByLayerId }: CollectDeckClickHitOptions,
): FeatureClickHit | null {
  for (const info of infos) {
    if (!info.layer) {
      continue;
    }

    const rootId = lookupDeckLayerRootId(info.layer.id);
    if (!exclusiveLayerIds.has(rootId)) {
      continue;
    }

    const pick = resolveExclusiveFeaturePick(info, exclusiveLayerIds, resolversByLayerId);
    if (!pick) {
      return null;
    }

    return {
      ...pick,
      attributes: readFeaturePropertiesSnapshot(info.object),
    };
  }

  return null;
}
