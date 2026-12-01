import { Provider } from 'jotai';
import type { ReactNode } from 'react';

import { defaultPaweheStore, type PaweheStore } from '@/lib/pawehe/session/paweheStore';

type PaweheProviderProps = {
  /** Defaults to `defaultPaweheStore`. Pass `createPaweheStore()` for isolated stories. */
  store?: PaweheStore;
  children: ReactNode;
};

/**
 * Jotai session mount for pawehe trees.
 *
 * Mount once above route session / stage chrome. Session keys are scoped by
 * `RouteSession` `scope`. Stories pass `createPaweheStore()` for an isolated
 * store. TanStack Query is provided by the app root or Storybook preview —
 * this provider does not nest a second `QueryClient`.
 */
export function PaweheProvider({ store = defaultPaweheStore, children }: PaweheProviderProps) {
  return <Provider store={store}>{children}</Provider>;
}
