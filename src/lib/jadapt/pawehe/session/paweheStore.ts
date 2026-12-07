import { createStore } from 'jotai/vanilla';

export type PaweheStore = ReturnType<typeof createStore>;

/** Creates an isolated jotai store — use a fresh store per Storybook story. */
export function createPaweheStore(): PaweheStore {
  return createStore();
}

/**
 * App-wide default store. Prefer passing an explicit store into `PaweheProvider`
 * when tests or stories need isolation.
 */
export const defaultPaweheStore: PaweheStore = createPaweheStore();
