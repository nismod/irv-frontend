import type { PaweheStore } from '@/lib/pawehe/session/paweheStore';
import {
  getRouteSessionParam,
  type RouteSessionSeed,
} from '@/lib/pawehe/session/routeSessionParamAtoms';
import {
  buildRouteSessionParamsSearch,
  normalizeRouteSessionParam,
  type RouteSessionParamListItem,
} from '@/lib/pawehe/session/routeSessionParamSyncLogic';

import { nationalAdminLevelParam } from '@/pages/national/nationalAdminLevel';
import { NATIONAL_SCOPE, nationalDrawerParam } from '@/pages/national/nationalDrawers';
import { nationalLayersParam } from '@/pages/national/nationalLayers';

/** Request search params. Absent keys are omitted. */
export type NationalSearchParams = Record<string, string | string[] | undefined>;

/**
 * Canonical National URL-mirrored session params (drawer, layers, admin).
 * Seeds, entry redirect, and `PaweheStage` must all use this list.
 */
export const NATIONAL_SESSION_PARAMS: readonly RouteSessionParamListItem[] = [
  nationalDrawerParam,
  nationalLayersParam,
  nationalAdminLevelParam,
];

/**
 * Seeds for the first paint when the request has session keys.
 * Null when those keys are absent — leftover session stays until URL sync
 * or a store-backed entry redirect rewrites the query.
 */
export function nationalMountSeeds(search: NationalSearchParams): RouteSessionSeed[] | null {
  if (!nationalSearchHasSessionKeys(search)) {
    return null;
  }

  return nationalSessionSeeds(search);
}

/**
 * Query string for the leftover National session in `store`.
 * Uses National-scoped values only — never request/Global search params —
 * so Global's `?drawer=` cannot leak into `/national/{iso3}`.
 */
export function nationalSessionSearchFromStore(store: PaweheStore): string {
  return buildRouteSessionParamsSearch(NATIONAL_SESSION_PARAMS, (def) =>
    getRouteSessionParam(NATIONAL_SCOPE, def.key, def.defaultValue, store),
  );
}

/** True when the request has `drawer`, `layers`, or `admin`. */
function nationalSearchHasSessionKeys(search: NationalSearchParams): boolean {
  return NATIONAL_SESSION_PARAMS.some((def) => firstSearchParam(search[def.key]) != null);
}

/** Session values for the first paint from request search. */
function nationalSessionSeeds(search: NationalSearchParams): RouteSessionSeed[] {
  return NATIONAL_SESSION_PARAMS.map((def) => seedParam(search, def));
}

function seedParam(search: NationalSearchParams, def: RouteSessionParamListItem): RouteSessionSeed {
  return {
    scope: NATIONAL_SCOPE,
    key: def.key,
    value: normalizeRouteSessionParam(firstSearchParam(search[def.key]), def),
  };
}

function firstSearchParam(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value ?? null;
}
