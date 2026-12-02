import {
  stackedBarOuterRect,
  stackedBarRowTotal,
} from '@/lib/playfair/charts/band/shared/bandBarGeometry';
import {
  resolveBandChartPlotMargins,
  resolveRankedBarPlotMargin,
  showsRankedValueBaselineLabel,
  stackedBarPlotMarginFeatures,
} from '@/lib/playfair/charts/band/shared/bandChartLabelReserve';
import {
  BAND_CHART_BAND_SIZE,
  BAND_CHART_DEFAULT_LABEL_MAX_LENGTH,
} from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import { stackedBarMargin } from '@/lib/playfair/charts/band/shared/bandChartMargins';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import { BandChartPlot } from '@/lib/playfair/charts/band/shared/BandChartPlot';
import { BandReferenceLines } from '@/lib/playfair/charts/band/shared/BandReferenceLines';
import { BandRowOutlineLayer } from '@/lib/playfair/charts/band/shared/BandRowOutlineLayer';
import { BandValueBaselineLabel } from '@/lib/playfair/charts/band/shared/BandValueBaselineLabel';
import { resolveBandChartHighlight } from '@/lib/playfair/charts/band/shared/interaction/resolveBandChartHighlight';
import { useBandChartPlotOverlay } from '@/lib/playfair/charts/band/shared/interaction/useBandChartPlotOverlay';
import { ChartEmptyState } from '@/lib/playfair/charts/shared/ChartEmptyState';
import { defaultBarValueFormatter } from '@/lib/playfair/charts/shared/format/chartFormatters';
import type { PlayfairChartTooltipProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type {
  BandChartOrientation,
  BarReferenceLine,
  ChartHighlightProps,
  StackedBarItem,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';

import type { StackedBarEndLabel } from './stackedBarEndLabel';
import { StackedBarLayer } from './StackedBarLayer';

export type {
  StackedBarItem,
  StackedBarSegment,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';

type StackedBarChartProps = ChartHighlightProps &
  PlayfairChartTooltipProps<StackedBarItem> & {
    items: StackedBarItem[];
    orientation?: BandChartOrientation;
    margin?: ChartMargin;
    /**
     * Horizontal row thickness (px). Height grows so bandwidth matches.
     * Ignored when orientation resolves to vertical.
     */
    bandSize?: number;
    labelMaxLength?: number;
    /**
     * Value axis. Omit to hug the painted window (`[0, max row total]`).
     * Pass a domain to keep values outside the window on the axis (e.g. 0–100).
     */
    xDomain?: [number, number];
    formatTotal?: (total: number, item: StackedBarItem) => string;
    /**
     * Text at the bar end. Defaults to the row total.
     * Return a fill to color the label with one segment.
     */
    formatEndLabel?: (item: StackedBarItem) => StackedBarEndLabel | null;
    /** Fallback label when a reference line has no `label`. */
    formatReferenceValue?: (value: number) => string;
    /**
     * Optional dashed guides. Hidden below `minWidthForReferenceLines`.
     * A line at 0 replaces the extra numeric baseline `0` tick.
     */
    referenceLines?: BarReferenceLine[];
    /**
     * Plot width below which guides are omitted.
     * Stacks and `xDomain` still apply. Defaults to 200.
     */
    minWidthForReferenceLines?: number;
    segmentColors?: readonly string[];
    emptyState?: string;
    /** Accessible name for the chart graphic. */
    ariaLabel?: string;
  };

const DEFAULT_EMPTY_STATE = 'No data available.';
const DEFAULT_REFERENCE_LINE_MIN_WIDTH = 200;

/**
 * Composite band chart — ordered segments per row sum to a total magnitude.
 * Segments render left-to-right (horizontal) or bottom-to-top (vertical).
 * Horizontal rows use fixed `bandSize` (plot height grows with row count);
 * vertical columns use a fixed plot height and size bands from measured width.
 * A null segment value skips that fill; a row with only nulls keeps the
 * category tick and draws no bar (same pending pattern as `BarItem.value`).
 * The end label is the row total unless `formatEndLabel` names another figure.
 * Pass `xDomain` and `referenceLines` for a fixed share axis (0–100).
 * Pass `highlightedId` / `selectedId` and matching callbacks to the same state
 * setter — hover and selection are independently optional; outline chrome
 * paints after the category axis for either id (one outer rect per stack).
 * Tooltip opens from the full row/column hit layer (or keyboard focus on a
 * category tick) when `TooltipContent` is wired — an external `highlightedId`
 * outlines without opening the chart tooltip.
 */
export function StackedBarChart(props: StackedBarChartProps) {
  const { items, emptyState = DEFAULT_EMPTY_STATE } = props;

  if (items.length === 0) {
    return <ChartEmptyState message={emptyState} />;
  }

  return <StackedBarChartGraphic {...props} />;
}

function StackedBarChartGraphic({
  items,
  orientation = 'auto',
  margin,
  bandSize = BAND_CHART_BAND_SIZE,
  labelMaxLength = BAND_CHART_DEFAULT_LABEL_MAX_LENGTH,
  xDomain,
  formatTotal = defaultBarValueFormatter,
  formatEndLabel,
  formatReferenceValue = defaultBarValueFormatter,
  referenceLines,
  minWidthForReferenceLines = DEFAULT_REFERENCE_LINE_MIN_WIDTH,
  segmentColors,
  TooltipContent,
  ariaLabel = 'Stacked bar chart',
  highlightedId = null,
  onHighlightChange,
  selectedId = null,
  onItemSelect,
  interactionActive = true,
}: StackedBarChartProps) {
  const { activeHighlightId, activeSelectedId, categoryAxis } = resolveBandChartHighlight({
    items,
    highlightedId,
    selectedId,
    onItemSelect,
  });
  const overlay = useBandChartPlotOverlay({
    onHighlightChange,
    onItemSelect,
    TooltipContent,
    interactionActive,
  });

  const hasReferenceLabels =
    referenceLines?.some((referenceLine) => referenceLine.label || referenceLine.sublabel) ?? false;
  const hasReferenceSublabels =
    referenceLines?.some((referenceLine) => referenceLine.sublabel) ?? false;
  const showsValueBaselineLabel = showsRankedValueBaselineLabel(xDomain?.[0] ?? 0, referenceLines);
  const usesRankedShareAxis = xDomain != null || Boolean(referenceLines?.length);

  const resolvePlotMargin = (
    resolvedOrientation: ResolvedBandChartOrientation,
    _plotItems: StackedBarItem[],
  ) => {
    if (usesRankedShareAxis) {
      return resolveRankedBarPlotMargin(resolvedOrientation, {
        margin,
        showsValueBaselineLabel,
        hasReferenceLineLabels: hasReferenceLabels,
        hasReferenceLineSublabels: hasReferenceSublabels,
      });
    }

    return resolveBandChartPlotMargins(
      margin ?? stackedBarMargin(resolvedOrientation),
      stackedBarPlotMarginFeatures(resolvedOrientation),
    );
  };

  return (
    <BandChartPlot
      items={items}
      orientation={orientation}
      bandSize={bandSize}
      labelMaxLength={labelMaxLength}
      ariaLabel={ariaLabel}
      overlay={overlay}
      categoryAxis={categoryAxis}
      activeHighlightId={activeHighlightId}
      activeSelectedId={activeSelectedId}
      resolvePlotMargin={resolvePlotMargin}
      resolveValueDomain={(chartData) => {
        if (xDomain) {
          return xDomain;
        }

        const maxTotal = Math.max(...chartData.map((item) => stackedBarRowTotal(item.segments)), 1);
        return [0, maxTotal];
      }}
      chrome={(ctx) => {
        const rects = ctx.chartData.flatMap((item) => {
          const rect = stackedBarOuterRect(
            ctx.resolvedOrientation,
            ctx.scales,
            item.id,
            item.segments,
          );
          return rect ? [{ id: item.id, rect }] : [];
        });

        return (
          <BandRowOutlineLayer
            rects={rects}
            activeHighlightId={ctx.activeHighlightId}
            activeSelectedId={ctx.activeSelectedId}
          />
        );
      }}
    >
      {(ctx) => (
        <>
          {ctx.resolvedOrientation === 'horizontal' && showsValueBaselineLabel ? (
            <BandValueBaselineLabel
              x={ctx.scales.valueScale(0) ?? 0}
              label={formatReferenceValue(0)}
            />
          ) : null}

          {referenceLines && referenceLines.length > 0 ? (
            <BandReferenceLines
              orientation={ctx.resolvedOrientation}
              referenceLines={referenceLines}
              valueScale={ctx.scales.valueScale}
              innerWidth={ctx.innerWidth}
              innerHeight={ctx.innerHeight}
              minWidthForReferenceLines={minWidthForReferenceLines}
              formatReferenceValue={formatReferenceValue}
            />
          ) : null}

          <StackedBarLayer
            orientation={ctx.resolvedOrientation}
            chartData={ctx.chartData}
            scales={ctx.scales}
            formatTotal={formatTotal}
            formatEndLabel={formatEndLabel}
            segmentColors={segmentColors}
          />
        </>
      )}
    </BandChartPlot>
  );
}
