import type { Layer } from '@deck.gl/core';
import { useState } from 'react';

import {
  EMPTY_DECK_LAYERS,
  resolveStableDeckLayers,
  type StableDeckLayersState,
} from '@/lib/portolano/deck/stableDeckLayers';

/**
 * Keeps deck.gl layer instances stable across React re-renders until
 * `revision` changes. Pass a string that changes when data or style inputs
 * that should rebuild layers change.
 *
 * Cache updates during render when `revision` changes (React "adjust state
 * when a prop changes" pattern) so the latest `buildLayers` closure is used
 * without reading refs during render.
 */
export function useStableDeckLayers(revision: string, buildLayers: () => Layer[]): Layer[] {
  const [cache, setCache] = useState<StableDeckLayersState>({
    revision: '',
    layers: EMPTY_DECK_LAYERS,
  });

  if (cache.revision !== revision) {
    const next = resolveStableDeckLayers(revision, cache, buildLayers);
    setCache(next);
    return next.layers;
  }

  return cache.layers;
}
