import { atom } from 'jotai';

import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { StyleBackground } from '@/lib/portolano/base/styles/bundledStyle';

/** Background and label visibility for one dashboard scope. Not URL-mirrored. */
export type DashboardBasemap = {
  background: StyleBackground;
  showLabels: boolean;
};

/** Default basemap when a scope has no stored preference. */
export const DEFAULT_DASHBOARD_BASEMAP: DashboardBasemap = {
  background: 'map',
  showLabels: true,
};

/** Per-scope basemap preferences. Not URL-mirrored. */
export const dashboardBasemapsAtom = atom<Partial<Record<RouteSessionScope, DashboardBasemap>>>({});
