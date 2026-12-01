import { useEffect } from 'react';

import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useDashboardSelection } from '@/lib/pawehe/session/useDashboardSelection';

/**
 * Drops the pin when its layer is no longer in the visible id list.
 */
export function useClearDashboardSelectionWhenHidden(
  scope: RouteSessionScope,
  visibleLayerIds: readonly string[],
): void {
  const { selection, clearSelection } = useDashboardSelection(scope);

  useEffect(() => {
    if (!selection) {
      return;
    }
    if (visibleLayerIds.includes(selection.layerId)) {
      return;
    }
    clearSelection();
  }, [clearSelection, selection, visibleLayerIds]);
}
