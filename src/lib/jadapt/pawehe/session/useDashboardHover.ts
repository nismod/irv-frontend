import { useAtomValue, useSetAtom } from 'jotai';
import { useCallback } from 'react';

import {
  clearDashboardHoverAtom,
  dashboardHoversAtom,
  EMPTY_DASHBOARD_HOVER,
  setDashboardHoverAtom,
  type DashboardHover,
} from '@/lib/pawehe/session/dashboardHoverAtoms';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';

export type UseDashboardHoverResult = DashboardHover & {
  setHover: (hover: DashboardHover) => void;
  clearHover: () => void;
};

/**
 * Dashboard hover for one scope — not URL-mirrored.
 *
 * One snapshot: optional pointer, one exclusive feature pick, and any
 * additive raster samples at that pointer. Discrete features (polygons,
 * points, lines) share `exclusivePick`. Raster pixels stack in
 * `additiveRasters`. The overlay writes pointer plus hits; a non-map writer
 * sends a feature pick and `pointer: null`.
 */
export function useDashboardHover(scope: RouteSessionScope): UseDashboardHoverResult {
  const hovers = useAtomValue(dashboardHoversAtom);
  const setDashboardHover = useSetAtom(setDashboardHoverAtom);
  const clearDashboardHover = useSetAtom(clearDashboardHoverAtom);
  const hover = hovers[scope] ?? EMPTY_DASHBOARD_HOVER;

  const setHover = useCallback(
    (next: DashboardHover) => {
      setDashboardHover({ scope, hover: next });
    },
    [scope, setDashboardHover],
  );

  const clearHover = useCallback(() => {
    clearDashboardHover(scope);
  }, [clearDashboardHover, scope]);

  return {
    ...hover,
    setHover,
    clearHover,
  };
}
