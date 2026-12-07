import { atom } from 'jotai';

import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';

/**
 * One camera per dashboard scope. Not tagged by country.
 * The route clears this slot when geography changes. Not URL-mirrored.
 */
export type DashboardCamera = {
  longitude: number;
  latitude: number;
  zoom: number;
};

/** Per-scope stored cameras. Not URL-mirrored. */
export const dashboardCamerasAtom = atom<Partial<Record<RouteSessionScope, DashboardCamera>>>({});

/** Write the camera for one dashboard scope. */
export const setDashboardCameraAtom = atom(
  null,
  (
    get,
    set,
    {
      scope,
      camera,
    }: {
      scope: RouteSessionScope;
      camera: DashboardCamera;
    },
  ) => {
    set(dashboardCamerasAtom, {
      ...get(dashboardCamerasAtom),
      [scope]: camera,
    });
  },
);

/** Drop the dashboard camera so the next overlay mount fits opening bounds. */
export const clearDashboardCameraAtom = atom(null, (get, set, scope: RouteSessionScope) => {
  const current = get(dashboardCamerasAtom);
  if (!(scope in current)) {
    return;
  }

  const next = { ...current };
  delete next[scope];
  set(dashboardCamerasAtom, next);
});
