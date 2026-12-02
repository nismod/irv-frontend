import { useSyncExternalStore } from 'react';

/** False until after the first client paint; true once client state is safe to read. */
export function useIsHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
