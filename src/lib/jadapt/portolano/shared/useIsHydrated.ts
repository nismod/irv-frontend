import { useSyncExternalStore } from 'react';

/**
 * False on the server and the first client paint; true once client state is
 * safe to read. Used so Map mounts only after hydration-safe render.
 */
export function useIsHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
