import { useAtom } from 'jotai';
import { useCallback } from 'react';

import {
  dashboardBasemapsAtom,
  DEFAULT_DASHBOARD_BASEMAP,
  type DashboardBasemap,
} from '@/lib/pawehe/session/dashboardBasemapAtoms';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { StyleBackground } from '@/lib/portolano/base/styles/bundledStyle';

type UseDashboardBasemapResult = {
  background: StyleBackground;
  showLabels: boolean;
  setBackground: (background: StyleBackground) => void;
  setShowLabels: (showLabels: boolean) => void;
};

/**
 * Scoped basemap session (background + labels). Not URL-mirrored.
 *
 * Prefer `StageBasemapControl` to write and `PaweheStage` to resolve the
 * style. Use this hook only for a custom control or a custom attribution slot.
 *
 * Requires a parent `PaweheProvider`.
 */
export function useDashboardBasemap(scope: RouteSessionScope): UseDashboardBasemapResult {
  const [state, setState] = useAtom(dashboardBasemapsAtom);
  const current = state[scope] ?? DEFAULT_DASHBOARD_BASEMAP;

  const update = useCallback(
    (patch: Partial<DashboardBasemap>) => {
      setState((previous) => {
        const existing = previous[scope] ?? DEFAULT_DASHBOARD_BASEMAP;
        const next = { ...existing, ...patch };
        if (next.background === existing.background && next.showLabels === existing.showLabels) {
          return previous;
        }
        return { ...previous, [scope]: next };
      });
    },
    [scope, setState],
  );

  const setBackground = useCallback(
    (background: StyleBackground) => update({ background }),
    [update],
  );

  const setShowLabels = useCallback((showLabels: boolean) => update({ showLabels }), [update]);

  return {
    background: current.background,
    showLabels: current.showLabels,
    setBackground,
    setShowLabels,
  };
}
