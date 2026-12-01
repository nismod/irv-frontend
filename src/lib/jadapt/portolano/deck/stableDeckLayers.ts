import type { Layer } from '@deck.gl/core';

/** Shared empty slot — stable reference for "no layers" registrations. */
export const EMPTY_DECK_LAYERS: Layer[] = [];

export type StableDeckLayersState = {
  revision: string;
  layers: Layer[];
};

/**
 * Returns the next cached layer list for a revision key.
 * Rebuilds only when `revision` changes — avoids tearing down deck pick
 * handlers on every React render.
 */
export function resolveStableDeckLayers(
  revision: string,
  previous: StableDeckLayersState,
  buildLayers: () => Layer[],
): StableDeckLayersState {
  if (revision === previous.revision) {
    return previous;
  }

  if (revision === '') {
    return { revision, layers: EMPTY_DECK_LAYERS };
  }

  return { revision, layers: buildLayers() };
}
