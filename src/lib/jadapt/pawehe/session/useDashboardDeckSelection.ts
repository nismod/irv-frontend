import { useSetAtom } from 'jotai';
import { useCallback, useEffect } from 'react';

import {
  clearDashboardSelectionAtom,
  toggleDashboardSelectionAtom,
} from '@/lib/pawehe/session/dashboardSelectionAtoms';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { FeatureClickHit } from '@/lib/portolano/interaction/featurePickTypes';

export type UseDashboardDeckSelectionOptions = {
  /** When false, the map overlay is gone. Default `true`. */
  active?: boolean;
  /**
   * When false, do not write or clear. Default `true`.
   * Hover-only stages keep this off so a pin is never created or wiped.
   */
  enabled?: boolean;
};

/**
 * Overlay click writer for one dashboard scope.
 * Pass the returned handler to `DeckLayers` `onClickHits`.
 * A hit toggles the pin. `null` (empty or raster-only) clears.
 * Write-only — does not subscribe to the pin.
 */
export function useDashboardDeckSelection(
  scope: RouteSessionScope,
  { active = true, enabled = true }: UseDashboardDeckSelectionOptions = {},
): (hit: FeatureClickHit | null) => void {
  const toggleDashboardSelection = useSetAtom(toggleDashboardSelectionAtom);
  const clearDashboardSelection = useSetAtom(clearDashboardSelectionAtom);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    if (!active) {
      clearDashboardSelection(scope);
    }

    return () => {
      clearDashboardSelection(scope);
    };
  }, [active, clearDashboardSelection, enabled, scope]);

  return useCallback(
    (hit: FeatureClickHit | null) => {
      if (!enabled || !active) {
        return;
      }

      if (!hit) {
        clearDashboardSelection(scope);
        return;
      }

      toggleDashboardSelection({ scope, selection: hit });
    },
    [active, clearDashboardSelection, enabled, scope, toggleDashboardSelection],
  );
}
