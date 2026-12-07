import {
  useCallback,
  useEffect,
  useState,
  type ComponentType,
  type PointerEvent,
  type ReactNode,
} from 'react';

import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { ChartHighlightProps } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { localPoint } from '@/lib/playfair/charts/shared/visxComposedExports';
import { renderChartTooltipContent } from '@/lib/playfair/charts/tooltip/renderChartTooltipContent';

import type { DoughnutPaintSegment } from './prepareDoughnutArcs';

type TooltipAnchor = {
  left: number;
  top: number;
};

type UseDoughnutChartPlotOverlayInput = Pick<
  ChartHighlightProps,
  'onHighlightChange' | 'onItemSelect' | 'interactionActive'
> & {
  TooltipContent?: ComponentType<ChartTooltipContentProps<DoughnutPaintSegment>>;
};

/**
 * Arc pointer handlers + in-plot tooltip state for `DoughnutChart`.
 * Tooltip only runs when `onHighlightChange` is wired (same gate as band overlays).
 */
export function useDoughnutChartPlotOverlay({
  onHighlightChange,
  onItemSelect,
  TooltipContent,
  interactionActive = true,
}: UseDoughnutChartPlotOverlayInput) {
  const [tooltipAnchor, setTooltipAnchor] = useState<TooltipAnchor | null>(null);
  const [tooltipDatum, setTooltipDatum] = useState<DoughnutPaintSegment | null>(null);

  const clearHover = useCallback(() => {
    setTooltipAnchor(null);
    setTooltipDatum(null);
    onHighlightChange?.(null);
  }, [onHighlightChange]);

  // Drop local hover chrome when interaction turns off (render-time reset —
  // avoids setState-in-effect). Parent highlight is cleared in the effect below.
  const [hoverArmed, setHoverArmed] = useState(interactionActive);
  if (hoverArmed !== interactionActive) {
    setHoverArmed(interactionActive);
    if (!interactionActive) {
      setTooltipAnchor(null);
      setTooltipDatum(null);
    }
  }

  useEffect(() => {
    if (!interactionActive) {
      onHighlightChange?.(null);
    }
  }, [interactionActive, onHighlightChange]);

  const onArcPointerMove = useCallback(
    (event: PointerEvent<SVGPathElement>, segment: DoughnutPaintSegment) => {
      if (!onHighlightChange) {
        return;
      }

      const point = localPoint(event);
      if (point) {
        setTooltipAnchor({ left: point.x, top: point.y });
        setTooltipDatum(segment);
      }
      onHighlightChange(segment.id);
    },
    [onHighlightChange],
  );

  const onArcPointerOut = useCallback(() => {
    clearHover();
  }, [clearHover]);

  const onArcClick = useCallback(
    (segment: DoughnutPaintSegment) => {
      onItemSelect?.(segment.id);
    },
    [onItemSelect],
  );

  const renderTooltipContent = useCallback(
    (item: DoughnutPaintSegment): ReactNode => renderChartTooltipContent(TooltipContent, item),
    [TooltipContent],
  );

  return {
    tooltipAnchor,
    tooltipDatum,
    clearHover,
    onArcPointerMove,
    onArcPointerOut,
    onArcClick,
    renderTooltipContent,
    selectable: onItemSelect != null,
  };
}
