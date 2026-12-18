import { useRouteSessionParam } from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { RouteSessionParamDef } from '@/lib/pawehe/session/routeSessionParamSyncLogic';

import { NATIONAL_SCOPE } from '@/pages/national/catalogue/nationalDrawers';

/**
 * Map choropleth / series grain (admin 1–2).
 * Country totals use the population profile route with uppercase ISO3 as adm_id.
 */
export const NATIONAL_ADMIN_LEVELS = [1, 2] as const;

export type NationalAdminLevel = (typeof NATIONAL_ADMIN_LEVELS)[number];

export type NationalAdminLevelOptionId = `${NationalAdminLevel}`;

export const DEFAULT_NATIONAL_ADMIN_LEVEL: NationalAdminLevel = 1;

/** Search-param key for map grain. Omitted when the value is Admin 1. */
export const ADMIN_PARAM_KEY = 'admin' as const;

export function nationalAdminLevelOptionId(level: NationalAdminLevel): NationalAdminLevelOptionId {
  return level === 2 ? '2' : '1';
}

export function parseNationalAdminLevel(id: NationalAdminLevelOptionId): NationalAdminLevel {
  return id === '2' ? 2 : 1;
}

function parseAdminQuery(raw: string | null): NationalAdminLevel | null {
  if (raw === '2') {
    return 2;
  }
  if (raw === '1') {
    return 1;
  }
  return null;
}

/** Session + `?admin=`. URL present hydrates; Admin 1 drops the key. */
export const nationalAdminLevelParam: RouteSessionParamDef<NationalAdminLevel> = {
  key: ADMIN_PARAM_KEY,
  defaultValue: DEFAULT_NATIONAL_ADMIN_LEVEL,
  codec: {
    parse: parseAdminQuery,
    serialize: (value) => String(value),
  },
};

export function useNationalAdminLevel() {
  const [adminLevel, setAdminLevel] = useRouteSessionParam(NATIONAL_SCOPE, nationalAdminLevelParam);

  return { adminLevel, setAdminLevel };
}
