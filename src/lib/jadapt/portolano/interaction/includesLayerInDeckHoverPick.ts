import type { CollectDeckHoverHitsOptions } from '@/lib/portolano/interaction/collectDeckHoverHits';
import { lookupDeckLayerRootId } from '@/lib/portolano/interaction/lookupDeckLayerRootId';

/**
 * True when the layer's root id is exclusive or additive.
 * Use on the `picking:hover` pass only — other passes should still render.
 */
export function includesLayerInDeckHoverPick(
  layerId: string,
  {
    exclusiveLayerIds,
    additiveRasterLayerIds,
  }: Pick<CollectDeckHoverHitsOptions, 'exclusiveLayerIds' | 'additiveRasterLayerIds'>,
): boolean {
  const rootId = lookupDeckLayerRootId(layerId);
  return exclusiveLayerIds.has(rootId) || additiveRasterLayerIds.has(rootId);
}
