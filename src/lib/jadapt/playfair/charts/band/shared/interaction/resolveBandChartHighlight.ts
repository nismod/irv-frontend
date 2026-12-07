import { bandCategoryAxisInteractionProps } from '@/lib/playfair/charts/band/shared/interaction/bandCategoryAxisInteraction';
import type { ChartHighlightProps } from '@/lib/playfair/charts/shared/interaction/chartTypes';

export function resolveActiveBandItemId<T extends { id: string }>(
  items: T[],
  id: string | null | undefined,
): string | null {
  if (!id) {
    return null;
  }

  return items.some((item) => item.id === id) ? id : null;
}

export function resolveBandHighlightState<T extends { id: string }>(
  items: T[],
  { highlightedId, selectedId }: Pick<ChartHighlightProps, 'highlightedId' | 'selectedId'>,
) {
  return {
    activeHighlightId: resolveActiveBandItemId(items, highlightedId),
    activeSelectedId: resolveActiveBandItemId(items, selectedId),
  };
}

type ResolveBandChartHighlightInput<T extends { id: string }> = Pick<
  ChartHighlightProps,
  'highlightedId' | 'selectedId' | 'onItemSelect'
> & {
  items: T[];
};

/**
 * Resolves controlled highlight/selection ids to layer + axis tick styling.
 * Hit testing and tooltip placement live in `useBandChartPlotOverlay`.
 */
export function resolveBandChartHighlight<T extends { id: string }>({
  items,
  highlightedId = null,
  selectedId = null,
  onItemSelect,
}: ResolveBandChartHighlightInput<T>) {
  const { activeHighlightId, activeSelectedId } = resolveBandHighlightState(items, {
    highlightedId,
    selectedId,
  });

  const categoryAxis = bandCategoryAxisInteractionProps({
    activeHighlightId,
    activeSelectedId,
    onItemSelect,
  });

  return {
    activeHighlightId,
    activeSelectedId,
    categoryAxis,
  };
}
