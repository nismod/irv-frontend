import {
  useCallback,
  useEffect,
  useState,
  type ComponentType,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';

import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import { resolveBandItemAtPointer } from '@/lib/playfair/charts/band/shared/interaction/resolveBandItemAtPointer';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { ChartHighlightProps } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { ScaleBand } from '@/lib/playfair/charts/shared/visxComposedExports';
import { renderChartTooltipContent } from '@/lib/playfair/charts/tooltip/renderChartTooltipContent';

/** Per-render plot geometry — scales and margins change on every resize. */
export type BandChartPlotGeometry<T extends { id: string }> = {
  orientation: ResolvedBandChartOrientation;
  plotMargin: { top: number; left: number };
  categoryScale: ScaleBand<string>;
  itemIds: string[];
  items: T[];
};

export type BandChartOverlayProps = {
  onPointerMove: (event: PointerEvent<SVGRectElement>) => void;
  onPointerOut: () => void;
  onClick: (event: PointerEvent<SVGRectElement>) => void;
  className: string;
};

export type BandChartFrameHandlers = {
  overlayProps: BandChartOverlayProps;
  /** Keyboard focus on a category tick — same tooltip + highlight as the hit layer. */
  onCategoryLabelFocus: (tick: string | null) => void;
};

type TooltipAnchor = {
  left: number;
  top: number;
};

type UseBandChartPlotOverlayInput<T extends { id: string }> = Pick<
  ChartHighlightProps,
  'onHighlightChange' | 'onItemSelect' | 'interactionActive'
> & {
  TooltipContent?: ComponentType<ChartTooltipContentProps<T>>;
};

/** SVG-user anchor at the category band centre (keyboard focus has no pointer). */
function bandCentreTooltipPoint(
  geometry: BandChartPlotGeometry<{ id: string }>,
  tick: string,
): { x: number; y: number } {
  const bandStart = geometry.categoryScale(tick) ?? 0;
  const bandMid = bandStart + geometry.categoryScale.bandwidth() / 2;

  if (geometry.orientation === 'horizontal') {
    return {
      x: geometry.plotMargin.left,
      y: geometry.plotMargin.top + bandMid,
    };
  }

  return {
    x: geometry.plotMargin.left + bandMid,
    y: geometry.plotMargin.top,
  };
}

/**
 * Band chart hit testing: one full row/column overlay resolves item + tooltip
 * placement; category-tick focus uses the same local tooltip path. Calls
 * `onHighlightChange` on hover — wire the same setter as `highlightedId`.
 * Tooltip visibility uses plot-local datum + anchor (`ChartPlotTooltip` under
 * a fixed body portal with viewport flip bounds).
 */
export function useBandChartPlotOverlay<T extends { id: string }>({
  onHighlightChange,
  onItemSelect,
  TooltipContent,
  interactionActive = true,
}: UseBandChartPlotOverlayInput<T>) {
  const [tooltipAnchor, setTooltipAnchor] = useState<TooltipAnchor | null>(null);
  const [tooltipDatum, setTooltipDatum] = useState<T | null>(null);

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

  const applyHover = useCallback(
    (item: T | null, point: { x: number; y: number } | null) => {
      if (!item) {
        clearHover();
        return;
      }

      // No caller highlight loop — skip tooltip + callback until wired.
      if (!onHighlightChange) {
        return;
      }

      if (point) {
        setTooltipAnchor({ left: point.x, top: point.y });
        setTooltipDatum(item);
      }

      onHighlightChange(item.id);
    },
    [clearHover, onHighlightChange],
  );

  const createFrameHandlers = useCallback(
    (geometry: BandChartPlotGeometry<T>): BandChartFrameHandlers => {
      const resolveAtPointer = (event: PointerEvent<SVGRectElement> | MouseEvent<Element>) =>
        resolveBandItemAtPointer({
          event,
          orientation: geometry.orientation,
          plotMargin: geometry.plotMargin,
          categoryScale: geometry.categoryScale,
          itemIds: geometry.itemIds,
          items: geometry.items,
        });

      return {
        overlayProps: {
          onPointerMove: (event) => {
            const { item, point } = resolveAtPointer(event);
            applyHover(item, point);
          },
          onPointerOut: clearHover,
          onClick: (event) => {
            const { item } = resolveAtPointer(event);
            if (item) {
              onItemSelect?.(item.id);
            }
          },
          className: onItemSelect ? 'cursor-pointer' : 'cursor-default',
        },
        onCategoryLabelFocus: (tick) => {
          if (!tick) {
            clearHover();
            return;
          }

          const item = geometry.items.find((entry) => entry.id === tick) ?? null;
          if (!item) {
            clearHover();
            return;
          }

          applyHover(item, bandCentreTooltipPoint(geometry, tick));
        },
      };
    },
    [applyHover, clearHover, onItemSelect],
  );

  const renderTooltipContent = useCallback(
    (item: T): ReactNode => renderChartTooltipContent(TooltipContent, item),
    [TooltipContent],
  );

  return {
    tooltipAnchor,
    tooltipDatum,
    clearHover,
    createFrameHandlers,
    renderTooltipContent,
  };
}
