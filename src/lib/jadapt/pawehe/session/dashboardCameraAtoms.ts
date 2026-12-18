import { atom } from 'jotai';

import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';

/**
 * One camera per dashboard scope.
 * The route clears this slot when geography changes. Not URL-mirrored.
 */
export type DashboardCamera = {
  longitude: number;
  latitude: number;
  zoom: number;
};

/** Per-scope stored cameras. Not URL-mirrored. */
export const dashboardCamerasAtom = atom<Partial<Record<RouteSessionScope, DashboardCamera>>>({});

/**
 * Bumped when a scope's camera is cleared so persist listeners restart and
 * drop timeouts scheduled before the clear.
 */
export const dashboardCameraClearEpochAtom = atom<Partial<Record<RouteSessionScope, number>>>({});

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

/** Drop the dashboard camera so the next opening fit can run. */
export const clearDashboardCameraAtom = atom(null, (get, set, scope: RouteSessionScope) => {
  const epochs = get(dashboardCameraClearEpochAtom);
  set(dashboardCameraClearEpochAtom, {
    ...epochs,
    [scope]: (epochs[scope] ?? 0) + 1,
  });

  const current = get(dashboardCamerasAtom);
  if (!(scope in current)) {
    return;
  }

  const next = { ...current };
  delete next[scope];
  set(dashboardCamerasAtom, next);
});
