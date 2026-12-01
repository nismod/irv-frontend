import { useCallback, useState } from 'react';

import type {
  ChartHoverProps,
  ChartItemId,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';

/**
 * Local hover for a chart whose categories are not map features.
 * Returns the controlled pair `BarChart` already expects — the chart stays stateless.
 * Geography rankings use `useChartFeatureInteraction` instead; this hook does not
 * write dashboard hover or selection.
 */
export function useChartHighlight(): ChartHoverProps {
  const [highlightedId, setHighlightedId] = useState<ChartItemId | null>(null);
  const onHighlightChange = useCallback((id: ChartItemId | null) => {
    setHighlightedId(id);
  }, []);

  return { highlightedId, onHighlightChange };
}
