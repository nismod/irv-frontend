import type { Layer } from '@deck.gl/core';

/**
 * Reuse the clone when the source layer instance is unchanged.
 * Hover/selection slot updates must not replace a stable pickable fill —
 * a new GeoJsonLayer instance desyncs deck's picking buffer.
 */
const beforeIdCloneCache = new WeakMap<Layer, { beforeId: string; clone: Layer }>();

/**
 * Clone each layer with a MapLibre `beforeId` for interleaved stacking.
 * When `beforeId` is undefined, returns the same array reference.
 * Composite layers (TileLayer) must copy `beforeId` onto drawn sublayers —
 * the overlay filters the draw list by that prop.
 */
export function applyDeckBeforeId(layers: Layer[], beforeId: string | undefined): Layer[] {
  if (!beforeId) {
    return layers;
  }

  return layers.map((layer) => {
    const cached = beforeIdCloneCache.get(layer);
    if (cached?.beforeId === beforeId) {
      return cached.clone;
    }

    const clone = layer.clone({
      beforeId,
    } as Parameters<typeof layer.clone>[0]);
    beforeIdCloneCache.set(layer, { beforeId, clone });
    return clone;
  });
}
