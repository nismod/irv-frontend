import { useCallback } from 'react';

import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useDashboardHover } from '@/lib/pawehe/session/useDashboardHover';
import { useDashboardSelection } from '@/lib/pawehe/session/useDashboardSelection';
import type { ChartHighlightProps } from '@/lib/playfair/charts/shared/interaction/chartTypes';

export type ChartFeatureInteraction = ChartHighlightProps & {
  /** Clears the scoped pin — same as the stage callout close. Independent of hover. */
  clearSelection: () => void;
};

/**
 * Discrete chart ↔ dashboard hover/selection for one layer id.
 * Optional — categories that are not map features use `useChartHighlight` instead.
 * Pass the returned highlight props into any playfair band chart.
 * Hover writes exclusivePick with pointer: null (map highlight, no stage tooltip).
 * An external `highlightedId` strokes bars; the chart tooltip still needs a local
 * pointer on the plot. Selection uses empty attributes — callers that need a pin
 * snapshot pass their own toggle. `clearSelection` dismisses the pin (legend
 * dismiss / callout close).
 */
export function useChartFeatureInteraction(
  scope: RouteSessionScope,
  layerId: string,
): ChartFeatureInteraction {
  const { exclusivePick, setHover, clearHover } = useDashboardHover(scope);
  const { selection, toggleSelection, clearSelection } = useDashboardSelection(scope);

  const highlightedId = exclusivePick?.layerId === layerId ? exclusivePick.featureId : null;
  const selectedId = selection?.layerId === layerId ? selection.featureId : null;

  const onHighlightChange = useCallback(
    (id: string | null) => {
      if (id == null) {
        clearHover();
        return;
      }

      setHover({
        exclusivePick: { layerId, featureId: id },
        pointer: null,
        additiveRasters: [],
      });
    },
    [clearHover, layerId, setHover],
  );

  const onItemSelect = useCallback(
    (id: string) => {
      toggleSelection({ layerId, featureId: id, attributes: {} });
    },
    [layerId, toggleSelection],
  );

  return {
    highlightedId,
    selectedId,
    onHighlightChange,
    onItemSelect,
    clearSelection,
  };
}
