import type { ChartHighlightProps } from '@/lib/playfair/charts/shared/interaction/chartTypes';

export type BandCategoryAxisInteractionProps = {
  hoveredTick?: string | null;
  selectedTick?: string | null;
  onLabelClick?: (tick: string) => void;
};

type BandCategoryAxisInteractionInput = {
  activeHighlightId: string | null;
  activeSelectedId: string | null;
  onItemSelect?: ChartHighlightProps['onItemSelect'];
};

/** Category-axis tick styling and keyboard targets from controlled highlight/selection ids. */
export function bandCategoryAxisInteractionProps({
  activeHighlightId,
  activeSelectedId,
  onItemSelect,
}: BandCategoryAxisInteractionInput): BandCategoryAxisInteractionProps {
  return {
    hoveredTick: activeHighlightId,
    selectedTick: activeSelectedId,
    onLabelClick: onItemSelect ? (tick) => onItemSelect(tick) : undefined,
  };
}
