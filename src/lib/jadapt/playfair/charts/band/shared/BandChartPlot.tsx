import type { ReactNode } from 'react';

import { BandCategoryAxis } from '@/lib/playfair/charts/band/shared/BandCategoryAxis';
import { resolveStandardBandPlotHeight } from '@/lib/playfair/charts/band/shared/bandCategoryRange';
import {
  resolveFirstSlantedCategoryLabelLength,
  resolveSlantedCategoryScaleRangeInset,
} from '@/lib/playfair/charts/band/shared/bandChartLabelReserve';
import {
  BAND_CHART_BAND_PADDING,
  BAND_CHART_BAND_SIZE,
  BAND_CHART_DEFAULT_LABEL_MAX_LENGTH,
  CHART_PANEL_VERTICAL_MIN_WIDTH_PX,
} from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import {
  resolveBandChartOrientation,
  type ResolvedBandChartOrientation,
} from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import { BandChartPlotOrigin } from '@/lib/playfair/charts/band/shared/BandChartPlotOrigin';
import type { bandCategoryAxisInteractionProps } from '@/lib/playfair/charts/band/shared/interaction/bandCategoryAxisInteraction';
import { resolveBandChartHitRect } from '@/lib/playfair/charts/band/shared/interaction/resolveBandChartHitRect';
import type {
  BandChartFrameHandlers,
  BandChartOverlayProps,
  BandChartPlotGeometry,
} from '@/lib/playfair/charts/band/shared/interaction/useBandChartPlotOverlay';
import {
  prepareBandChartRows,
  type BandChartCategoryLabelLayout,
  type PreparedBandChartRow,
} from '@/lib/playfair/charts/band/shared/prepareBandChartRows';
import {
  createBandChartScales,
  type BandChartScales,
} from '@/lib/playfair/charts/band/shared/useBandChartScales';
import type {
  BandChartOrientation,
  BandChartRowBase,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';
import { ChartViewport } from '@/lib/playfair/charts/shared/viewport/ChartViewport';
import { ChartPlotTooltip } from '@/lib/playfair/charts/tooltip/ChartPlotTooltip';

export type BandChartPlotContext<T extends BandChartRowBase> = {
  width: number;
  plotHeight: number;
  innerWidth: number;
  innerHeight: number;
  resolvedOrientation: ResolvedBandChartOrientation;
  plotMargin: ChartMargin;
  chartData: PreparedBandChartRow<T>[];
  scales: BandChartScales;
  categoryLabelLayout: BandChartCategoryLabelLayout | undefined;
  overlayProps: BandChartOverlayProps;
  activeHighlightId: string | null;
  activeSelectedId: string | null;
};

type BandCategoryAxisExtraProps = Pick<
  React.ComponentProps<typeof BandCategoryAxis>,
  'getTickLabelStyle' | 'isTickUnderlined' | 'getSubLabel'
>;

/**
 * Hit-layer + in-plot tooltip API for band charts.
 * `T` is the category row scale key; `TTooltip` is the hover payload (usually
 * the same as `T`).
 */
export type BandChartPlotOverlay<T extends BandChartRowBase = BandChartRowBase, TTooltip = T> = {
  tooltipAnchor: { left: number; top: number } | null;
  tooltipDatum: TTooltip | null;
  /** Clears hover card + highlight; wired to `ChartPlotTooltip` scroll dismiss. */
  clearHover: () => void;
  createFrameHandlers: (geometry: BandChartPlotGeometry<T>) => BandChartFrameHandlers;
  renderTooltipContent: (item: TTooltip) => ReactNode;
};

type BandChartPlotProps<T extends BandChartRowBase, TTooltip = T> = {
  items: T[];
  orientation?: BandChartOrientation;
  /**
   * Horizontal row thickness (px). Height grows so bandwidth matches.
   * Ignored for vertical columns (bandwidth from measured width).
   */
  bandSize?: number;
  labelMaxLength?: number;
  /**
   * Horizontal category-tick wrap lines. Default 1 (single-line ellipsis).
   */
  labelMaxLines?: number;
  ariaLabel: string;
  /**
   * `scaleBand` paddingInner — keep in sync with height.
   * When `bandPaddingOuter` is omitted, outer matches (simple charts stay one knob).
   */
  bandPadding?: number;
  /** `scaleBand` paddingOuter. Defaults to `bandPadding`. */
  bandPaddingOuter?: number;
  overlay: BandChartPlotOverlay<T, TTooltip>;
  categoryAxis: ReturnType<typeof bandCategoryAxisInteractionProps>;
  activeHighlightId: string | null;
  activeSelectedId?: string | null;
  resolvePlotMargin: (orientation: ResolvedBandChartOrientation, items: T[]) => ChartMargin;
  resolveValueDomain: (
    chartData: PreparedBandChartRow<T>[],
    layout: {
      innerWidth: number;
      innerHeight: number;
      resolvedOrientation: ResolvedBandChartOrientation;
    },
  ) => [number, number];
  configureScales?: (
    scales: BandChartScales,
    ctx: {
      chartData: PreparedBandChartRow<T>[];
      innerWidth: number;
      innerHeight: number;
      resolvedOrientation: ResolvedBandChartOrientation;
    },
  ) => void;
  categoryAxisProps?: BandCategoryAxisExtraProps;
  /**
   * Marks under the category axis (guides, fills, value labels, center rule).
   */
  children: (ctx: BandChartPlotContext<T>) => ReactNode;
  /**
   * Selection / highlight outlines after the category axis so chrome clears
   * the axis line. Pass `BandRowOutlineLayer` (or equivalent).
   */
  chrome?: (ctx: BandChartPlotContext<T>) => ReactNode;
};

/**
 * Shared band chart shell — viewport, scales, category axis, full-row/column
 * hit layer, and in-plot tooltip.
 * Horizontal: fixed `bandSize` thickness; plot height grows with row count.
 * Vertical: fixed plot height; column bandwidth comes from measured width.
 *
 * Paint order: `children` (guides → fills → labels) → category axis →
 * `chrome` (selection outline) → hit rect. Outline chrome reads
 * `activeHighlightId` / `activeSelectedId` via the plot context.
 * Tooltip datum + placement come from the overlay (pointer on the hit layer
 * or keyboard focus on a category tick). External map highlight strokes
 * without a tooltip. Tooltip body renders only when `TooltipContent` is wired.
 */
export function BandChartPlot<T extends BandChartRowBase, TTooltip = T>({
  items,
  orientation = 'auto',
  bandSize = BAND_CHART_BAND_SIZE,
  labelMaxLength = BAND_CHART_DEFAULT_LABEL_MAX_LENGTH,
  labelMaxLines = 1,
  ariaLabel,
  bandPadding = BAND_CHART_BAND_PADDING,
  bandPaddingOuter,
  overlay,
  categoryAxis,
  activeHighlightId,
  activeSelectedId = null,
  resolvePlotMargin,
  resolveValueDomain,
  configureScales,
  categoryAxisProps,
  children,
  chrome,
}: BandChartPlotProps<T, TTooltip>) {
  const resolvePlotHeight = (resolvedOrientation: ResolvedBandChartOrientation) => {
    const plotMargin = resolvePlotMargin(resolvedOrientation, items);
    return resolveStandardBandPlotHeight(
      resolvedOrientation,
      items.length,
      plotMargin,
      bandSize,
      bandPadding,
      bandPaddingOuter,
    );
  };

  return (
    <ChartViewport>
      {({ width }) => {
        const resolvedOrientation =
          orientation === 'auto'
            ? resolveBandChartOrientation('auto', width, CHART_PANEL_VERTICAL_MIN_WIDTH_PX)
            : orientation;
        const plotMargin = resolvePlotMargin(resolvedOrientation, items);
        const plotHeight = resolvePlotHeight(resolvedOrientation);
        const innerWidth = Math.max(0, width - plotMargin.left - plotMargin.right);
        const innerHeight = Math.max(0, plotHeight - plotMargin.top - plotMargin.bottom);
        const categoryLabelLayout =
          resolvedOrientation === 'vertical' ? ('slanted' as const) : undefined;
        const chartData = prepareBandChartRows({
          items,
          orientation: resolvedOrientation,
          labelMaxLength,
          labelMaxLines,
          categoryAxisSize:
            resolvedOrientation === 'horizontal' ? plotMargin.left : plotMargin.bottom,
          categoryLabelLayout,
        });
        const valueDomain = resolveValueDomain(chartData, {
          innerWidth,
          innerHeight,
          resolvedOrientation,
        });
        const categoryRangeInsetLeft =
          categoryLabelLayout === 'slanted'
            ? resolveSlantedCategoryScaleRangeInset({
                innerWidth,
                categoryCount: chartData.length,
                maxLabelLength: resolveFirstSlantedCategoryLabelLength(
                  chartData,
                  chartData.map((item) => item.id),
                ),
                bandPadding,
              })
            : 0;
        const scales = createBandChartScales({
          orientation: resolvedOrientation,
          categoryIds: chartData.map((item) => item.id),
          valueDomain,
          innerWidth,
          innerHeight,
          bandPadding,
          bandPaddingOuter,
          categoryRangeInsetLeft,
        });

        configureScales?.(scales, {
          chartData,
          innerWidth,
          innerHeight,
          resolvedOrientation,
        });

        const { overlayProps, onCategoryLabelFocus } = overlay.createFrameHandlers({
          orientation: resolvedOrientation,
          plotMargin,
          categoryScale: scales.categoryScale,
          itemIds: chartData.map((item) => item.id),
          items: chartData,
        });

        const hitRect = resolveBandChartHitRect(
          resolvedOrientation,
          plotMargin,
          innerWidth,
          innerHeight,
        );

        const plotContext: BandChartPlotContext<T> = {
          width,
          plotHeight,
          innerWidth,
          innerHeight,
          resolvedOrientation,
          plotMargin,
          chartData,
          scales,
          categoryLabelLayout,
          overlayProps,
          activeHighlightId,
          activeSelectedId,
        };

        return (
          <div className="relative h-auto overflow-visible">
            <svg
              width="100%"
              height={plotHeight}
              style={{ display: 'block', overflow: 'visible' }}
              className="select-none"
              role="img"
              aria-label={ariaLabel}
            >
              <BandChartPlotOrigin margin={plotMargin}>{children(plotContext)}</BandChartPlotOrigin>

              <BandCategoryAxis
                orientation={resolvedOrientation}
                scale={scales.categoryScale}
                margin={plotMargin}
                innerHeight={innerHeight}
                categoryLabelLayout={categoryLabelLayout}
                formatTickLabel={(tick) => {
                  const item = chartData.find((entry) => entry.id === tick);
                  return item?.truncatedLabel ?? tick;
                }}
                {...categoryAxis}
                {...categoryAxisProps}
                getTickLabelLines={(tick) => {
                  const item = chartData.find((entry) => entry.id === tick);
                  return item?.truncatedLabelLines;
                }}
                onLabelFocus={onCategoryLabelFocus}
              />

              {chrome ? (
                <BandChartPlotOrigin margin={plotMargin}>{chrome(plotContext)}</BandChartPlotOrigin>
              ) : null}

              {/* After marks + axis + chrome so the full row/column receives pointers. */}
              <rect
                x={hitRect.x}
                y={hitRect.y}
                width={hitRect.width}
                height={hitRect.height}
                fill="transparent"
                {...overlayProps}
              />
            </svg>

            {overlay.tooltipDatum && overlay.tooltipAnchor ? (
              <ChartPlotTooltip position={overlay.tooltipAnchor} onDismiss={overlay.clearHover}>
                {overlay.renderTooltipContent(overlay.tooltipDatum)}
              </ChartPlotTooltip>
            ) : null}
          </div>
        );
      }}
    </ChartViewport>
  );
}
