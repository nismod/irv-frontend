import { useAtomValue, useSetAtom } from 'jotai';
import { useCallback } from 'react';

import {
  clearDashboardSelectionAtom,
  dashboardSelectionsAtom,
  setDashboardSelectionAtom,
  toggleDashboardSelectionAtom,
  type DashboardSelection,
} from '@/lib/pawehe/session/dashboardSelectionAtoms';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';

export type UseDashboardSelectionResult = {
  selection: DashboardSelection | null;
  setSelection: (selection: DashboardSelection | null) => void;
  toggleSelection: (selection: DashboardSelection) => void;
  clearSelection: () => void;
};

/**
 * Pinned exclusive feature for one scope — not URL-mirrored.
 * Toggle the same id to clear. A different id replaces.
 */
export function useDashboardSelection(scope: RouteSessionScope): UseDashboardSelectionResult {
  const selections = useAtomValue(dashboardSelectionsAtom);
  const setDashboardSelection = useSetAtom(setDashboardSelectionAtom);
  const toggleDashboardSelection = useSetAtom(toggleDashboardSelectionAtom);
  const clearDashboardSelection = useSetAtom(clearDashboardSelectionAtom);

  const setSelection = useCallback(
    (selection: DashboardSelection | null) => {
      setDashboardSelection({ scope, selection });
    },
    [scope, setDashboardSelection],
  );

  const toggleSelection = useCallback(
    (selection: DashboardSelection) => {
      toggleDashboardSelection({ scope, selection });
    },
    [scope, toggleDashboardSelection],
  );

  const clearSelection = useCallback(() => {
    clearDashboardSelection(scope);
  }, [clearDashboardSelection, scope]);

  return {
    selection: selections[scope] ?? null,
    setSelection,
    toggleSelection,
    clearSelection,
  };
}
