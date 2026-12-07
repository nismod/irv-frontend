/**
 * Route-scoped scalar session params.
 * Keys are `{scope}:{paramKey}` so concurrent routes / stories do not collide.
 * URL mirroring is handled by `RouteSessionParamsUrlSync`, not these hooks.
 */
import { atom, useAtom, useStore } from 'jotai';
import { useCallback } from 'react';

import {
  createPaweheStore,
  defaultPaweheStore,
  type PaweheStore,
} from '@/lib/pawehe/session/paweheStore';
import type { RouteSessionParamDef } from '@/lib/pawehe/session/routeSessionParamSyncLogic';

/** Opaque string identifying a dashboard route or Storybook mount. */
export type RouteSessionScope = string;

type RouteSessionParamState = Record<string, unknown>;

const routeSessionParamsAtom = atom<RouteSessionParamState>({});

/** Composite storage key: `{scope}:{paramKey}`. */
export function routeSessionParamKey(scope: RouteSessionScope, paramKey: string): string {
  return `${scope}:${paramKey}`;
}

/** One route-session value to write before the first read. */
export type RouteSessionSeed = {
  scope: RouteSessionScope;
  key: string;
  value: unknown;
};

/**
 * Writes route-session values into an existing store before the first read.
 * Merges with keys already stored so other scopes stay put.
 * Routes hydrate the app store this way; tests and stories use a fresh store.
 */
export function seedPaweheStore(store: PaweheStore, seeds: readonly RouteSessionSeed[]): void {
  const current = store.get(routeSessionParamsAtom);
  const next: RouteSessionParamState = { ...current };

  for (const seed of seeds) {
    next[routeSessionParamKey(seed.scope, seed.key)] = seed.value;
  }

  store.set(routeSessionParamsAtom, next);
}

/**
 * Fresh store with route-session values already stored.
 * The first read matches the request. The shared app store is left untouched.
 */
export function createSeededPaweheStore(seeds: readonly RouteSessionSeed[]): PaweheStore {
  const store = createPaweheStore();
  seedPaweheStore(store, seeds);
  return store;
}

/**
 * Read a session param outside React (e.g. mount sync).
 * Pass the same store the React tree uses — defaults to `defaultPaweheStore`.
 */
export function getRouteSessionParam<T>(
  scope: RouteSessionScope,
  paramKey: string,
  defaultValue: T,
  store: PaweheStore = defaultPaweheStore,
): T {
  const stored = store.get(routeSessionParamsAtom)[routeSessionParamKey(scope, paramKey)];
  return (stored as T | undefined) ?? defaultValue;
}

/** Low-level hook bound to a storage key + default (session truth only). */
export function useRouteSessionParamValue<T>(
  scope: RouteSessionScope,
  paramKey: string,
  defaultValue: T,
): readonly [T, (next: T | ((previous: T) => T)) => void] {
  const storageKey = routeSessionParamKey(scope, paramKey);
  const [sessionState, setSessionState] = useAtom(routeSessionParamsAtom);
  const value = (sessionState[storageKey] as T | undefined) ?? defaultValue;

  const setValue = useCallback(
    (next: T | ((previous: T) => T)) => {
      setSessionState((current) => {
        const previous = (current[storageKey] as T | undefined) ?? defaultValue;
        const resolved = typeof next === 'function' ? (next as (previous: T) => T)(previous) : next;

        return {
          ...current,
          [storageKey]: resolved,
        };
      });
    },
    [defaultValue, setSessionState, storageKey],
  );

  return [value, setValue] as const;
}

/** Route-scoped session param hook (session truth; URL via `RouteSessionParamsUrlSync`). */
export function useRouteSessionParam<T>(
  scope: RouteSessionScope,
  def: RouteSessionParamDef<T>,
): readonly [T, (next: T | ((previous: T) => T)) => void] {
  return useRouteSessionParamValue(scope, def.key, def.defaultValue);
}

/** Returns the jotai store from the nearest `PaweheProvider`. */
export function usePaweheStore(): PaweheStore {
  return useStore() as PaweheStore;
}
