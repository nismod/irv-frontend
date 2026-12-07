import type { PickingInfo } from '@deck.gl/core';

import type { FeaturePick, FeatureRefResolver } from '@/lib/portolano/interaction/featurePickTypes';
import { lookupDeckLayerRootId } from '@/lib/portolano/interaction/lookupDeckLayerRootId';

/**
 * Topmost exclusive-layer pick → FeaturePick, or null when the hit is outside
 * the exclusive set or has no resolver.
 */
export function resolveExclusiveFeaturePick(
  pickInfo: PickingInfo | null | undefined,
  exclusiveLayerIds: ReadonlySet<string>,
  resolversByLayerId: ReadonlyMap<string, FeatureRefResolver>,
): FeaturePick | null {
  if (!pickInfo?.layer || !pickInfo.object) {
    return null;
  }

  const layerId = lookupDeckLayerRootId(pickInfo.layer.id);
  if (!exclusiveLayerIds.has(layerId)) {
    return null;
  }

  const resolve = resolversByLayerId.get(layerId);
  if (!resolve) {
    return null;
  }

  return resolve(pickInfo.object) ?? null;
}
