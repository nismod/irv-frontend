import {
  useCallback,
  useState,
  type ComponentType,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type SVGProps,
} from 'react';

import {
  createContinuousScale,
  type ContinuousScaleKind,
} from '@/lib/playfair/charts/line/shared/createContinuousScale';
import {
  resolveContinuousSeriesStroke,
  type NormalizedContinuousSeries,
} from '@/lib/playfair/charts/line/shared/normalizeContinuousSeries';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type {
  ContinuousLineSelection,
  ContinuousSeriesHoverPayload,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';
import { localPoint, voronoi } from '@/lib/playfair/charts/shared/visxComposedExports';
import { renderChartTooltipContent } from '@/lib/playfair/charts/tooltip/renderChartTooltipContent';

type PixelSite = {
  x: number;
  y: number;
  payload: ContinuousSeriesHoverPayload;
};

type ContinuousLineHoverGeometry = {
  innerWidth: number;
  innerHeight: number;
  margin: ChartMargin;
  normalizedSeries: NormalizedContinuousSeries[];
  xDomain: [number, number];
  yDomain: [number, number];
  xScaleKind: ContinuousScaleKind;
  yScaleKind: ContinuousScaleKind;
};

type TooltipAnchor = {
  left: number;
  top: number;
};

type HoverHit = {
  payload: ContinuousSeriesHoverPayload;
  point: { x: number; y: number };
};

type UseContinuousLineHoverInput = {
  /** Observe-only — does not gate the tooltip or hover ring. */
  onHoverChange?: (datum: ContinuousSeriesHoverPayload | null) => void;
  /**
   * When set, a plot click selects the nearest sample (`x` + `seriesId`).
   * Tick-label selection is wired separately on ContinuousLinePlot (`x` only).
   */
  onSelect?: (selection: ContinuousLineSelection) => void;
  TooltipContent?: ComponentType<ChartTooltipContentProps<ContinuousSeriesHoverPayload>>;
  /**
   * Default tooltip body when `TooltipContent` is omitted.
   * Return null to suppress the tooltip while still driving the hover ring.
   */
  renderDefaultTooltip?: (datum: ContinuousSeriesHoverPayload) => ReactNode;
};

/** Nearest site by pixel X only — used for single-series plots (RP curves). */
function findNearestSiteByPixelX(sites: readonly PixelSite[], px: number): PixelSite | null {
  if (sites.length === 0) {
    return null;
  }

  let best = sites[0];
  let bestDx = Math.abs(best.x - px);
  for (let index = 1; index < sites.length; index += 1) {
    const site = sites[index];
    const dx = Math.abs(site.x - px);
    if (dx < bestDx) {
      best = site;
      bestDx = dx;
    }
  }
  return best;
}

/**
 * Chart-owned nearest-point hover for continuous-line plots.
 * Single series snaps by pixel X only (vertical position ignored). Multiple
 * series use 2D voronoi so overlapping curves resolve by proximity.
 * Tooltip and hover ring use internal state; `onHoverChange` is observe-only
 * (same contract as year / continuous series charts). Optional `onSelect` adds plot click
 * with `seriesId`. Tooltip follows the pointer — anchoring to the site jumps
 * at huge endpoint cells.
 */
export function useContinuousLineHover({
  onHoverChange,
  onSelect,
  TooltipContent,
  renderDefaultTooltip,
}: UseContinuousLineHoverInput) {
  const [hoveredDatum, setHoveredDatum] = useState<ContinuousSeriesHoverPayload | null>(null);
  const [tooltipAnchor, setTooltipAnchor] = useState<TooltipAnchor | null>(null);

  const clearHover = useCallback(() => {
    setHoveredDatum(null);
    setTooltipAnchor(null);
    onHoverChange?.(null);
  }, [onHoverChange]);

  const applyHover = useCallback(
    (payload: ContinuousSeriesHoverPayload | null, point: { x: number; y: number } | null) => {
      if (!payload) {
        clearHover();
        return;
      }

      setHoveredDatum(payload);
      if (point) {
        setTooltipAnchor({ left: point.x, top: point.y });
      }
      onHoverChange?.(payload);
    },
    [clearHover, onHoverChange],
  );

  const createFrameHandlers = useCallback(
    (geometry: ContinuousLineHoverGeometry) => {
      const xScale = createContinuousScale(geometry.xScaleKind, geometry.xDomain, [
        0,
        geometry.innerWidth,
      ]);
      const yScale = createContinuousScale(geometry.yScaleKind, geometry.yDomain, [
        geometry.innerHeight,
        0,
      ]);

      const sites: PixelSite[] = [];

      geometry.normalizedSeries.forEach((entry, seriesIndex) => {
        for (const point of entry.points) {
          sites.push({
            x: xScale(point.x) ?? 0,
            y: yScale(point.y) ?? 0,
            payload: {
              seriesId: entry.id,
              label: entry.label,
              x: point.x,
              y: point.y,
              stroke: resolveContinuousSeriesStroke(entry),
              seriesIndex,
            },
          });
        }
      });

      // One series → X-only; two or more → 2D voronoi (Y resolves overlaps).
      const snapByXOnly = geometry.normalizedSeries.length <= 1;
      const voronoiLayout = snapByXOnly
        ? null
        : voronoi<PixelSite>({
            x: (datum) => datum.x,
            y: (datum) => datum.y,
            width: geometry.innerWidth,
            height: geometry.innerHeight,
          })(sites);

      const findHit = (
        event: PointerEvent<SVGRectElement> | MouseEvent<SVGRectElement>,
      ): HoverHit | null => {
        const point = localPoint(event);

        if (!point) {
          return null;
        }

        // Overlay rect lives inside a margin-translated Group; localPoint is
        // SVG user space, so subtract margin for site lookup.
        const px = point.x - geometry.margin.left;
        const py = point.y - geometry.margin.top;

        const site = snapByXOnly
          ? findNearestSiteByPixelX(sites, px)
          : (voronoiLayout?.find(px, py)?.data ?? null);

        if (!site) {
          return null;
        }

        return { payload: site.payload, point };
      };

      const overlayProps: SVGProps<SVGRectElement> = {
        onPointerMove: (event) => {
          const hit = findHit(event);

          if (!hit) {
            clearHover();
            return;
          }

          applyHover(hit.payload, {
            x: hit.point.x,
            y: hit.point.y,
          });
        },
        onPointerOut: clearHover,
      };

      if (onSelect) {
        overlayProps.className = 'cursor-pointer';
        overlayProps.onClick = (event) => {
          const hit = findHit(event);
          if (!hit) {
            return;
          }
          onSelect({
            x: hit.payload.x,
            seriesId: hit.payload.seriesId,
          });
        };
      }

      return { overlayProps };
    },
    [applyHover, clearHover, onSelect],
  );

  const renderTooltipContent = useCallback(
    (datum: ContinuousSeriesHoverPayload): ReactNode => {
      if (TooltipContent) {
        return renderChartTooltipContent(TooltipContent, datum);
      }
      return renderDefaultTooltip?.(datum) ?? null;
    },
    [TooltipContent, renderDefaultTooltip],
  );

  return {
    hoveredDatum,
    tooltipAnchor,
    clearHover,
    createFrameHandlers,
    renderTooltipContent,
  };
}
