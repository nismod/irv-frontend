import {
  divergingBarRectProps,
  rankedBarRectProps,
} from '@/lib/playfair/charts/band/shared/bandBarGeometry';
import { BandCenterRule } from '@/lib/playfair/charts/band/shared/BandCenterRule';
import {
  resolveDivergingHorizontalValueScaleRange,
  resolveDivergingVerticalValueScaleRange,
  resolveRankedBarPlotMargin,
  showsRankedValueBaselineLabel,
} from '@/lib/playfair/charts/band/shared/bandChartLabelReserve';
import {
  BAND_CHART_BAND_SIZE,
  BAND_CHART_DEFAULT_LABEL_MAX_LENGTH,
} from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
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
  BarItem,
  BarReferenceLine,
  ChartHighlightProps,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';

import { BarLayer } from './BarLayer';
import { barMarkValue, markedBarValues } from './barMarkValue';

export type { BarItem, BarReferenceLine };

/** `"zero"` is a magnitude list. `"center"` draws bars out from zero. */
export type BarBaseline = 'zero' | 'center';

type BarChartProps = ChartHighlightProps &
  PlayfairChartTooltipProps<BarItem> & {
    items: BarItem[];
    /**
     * `"zero"` bars grow from zero. `"center"` uses a gap and a rule at zero,
     * with labels on the outer tip. Does not follow the sign of `xDomain`.
     */
    baseline?: BarBaseline;
    /**
     * Band layout. Defaults to `horizontal` (rows). Pass `vertical` for columns,
     * or `auto` to switch at `CHART_PANEL_VERTICAL_MIN_WIDTH_PX`.
     */
    orientation?: BandChartOrientation;
    emptyState?: string;
    margin?: ChartMargin;
    /**
     * Horizontal row thickness (px). Height grows so bandwidth matches.
     * Ignored when orientation resolves to vertical.
     */
    bandSize?: number;
    labelMaxLength?: number;
    /**
     * Value axis. Omit on a zero baseline to hug the painted window (`[0, max]`).
     * Omit on a center baseline for a symmetric axis around the painted rows.
     * Pass a domain to keep values outside the window on the axis. Sibling
     * plots under one figure should share `sharedBarValueDomain(...)` — the
     * lib keeps horizontal gutters stable so lengths stay comparable in
     * pixels, not only in domain units.
     */
    xDomain?: [number, number];
    formatValue?: (value: number, item: BarItem) => string;
    /** Fallback label when a reference line has no `label`. */
    formatReferenceValue?: (value: number) => string;
    /**
     * Optional dashed guides. Hidden below `minWidthForReferenceLines`.
     * A line at 0 replaces the extra numeric baseline `0` tick.
     */
    referenceLines?: BarReferenceLine[];
    /**
     * Plot width below which guides are omitted.
     * Bars and `xDomain` still apply. Defaults to 200.
     */
    minWidthForReferenceLines?: number;
    defaultBarColor?: string;
    coloredBarOpacity?: number;
    neutralBarOpacity?: number;
    /** Accessible name for the chart graphic. */
    ariaLabel?: string;
  };

const DEFAULT_EMPTY_STATE = 'No data available.';
const DEFAULT_REFERENCE_LINE_MIN_WIDTH = 200;

function referenceMarksZero(referenceLines?: BarReferenceLine[]) {
  return referenceLines?.some((referenceLine) => Math.abs(referenceLine.value) <= 1e-9) ?? false;
}

/**
 * One bar per category. Does not sort — pass rows from `buildRankedBarItems`,
 * or any caller order.
 * A null `value` keeps that category tick and draws no bar and no end number.
 * `baseline` selects bars from zero or a center rule. `orientation` only turns
 * the same labels and axis. Horizontal rows use fixed `bandSize` (plot height
 * grows with row count); vertical columns use a fixed plot height and size
 * bands from measured width.
 * Pass `highlightedId` / `selectedId` and matching callbacks to the same state
 * setter — hover and selection are independently optional; outline chrome
 * paints after the category axis for either id. Tooltip opens from the full
 * row/column hit layer (or keyboard focus on a category tick) when
 * `TooltipContent` is wired — an external `highlightedId` outlines without
 * opening the chart tooltip.
 */
export function BarChart(props: BarChartProps) {
  const { items, emptyState = DEFAULT_EMPTY_STATE } = props;

  if (items.length === 0) {
    return <ChartEmptyState message={emptyState} />;
  }

  return <BarChartGraphic {...props} />;
}

function BarChartGraphic({
  items,
  baseline = 'zero',
  orientation = 'horizontal',
  margin,
  bandSize = BAND_CHART_BAND_SIZE,
  labelMaxLength = BAND_CHART_DEFAULT_LABEL_MAX_LENGTH,
  xDomain,
  formatValue = defaultBarValueFormatter,
  formatReferenceValue = defaultBarValueFormatter,
  referenceLines,
  minWidthForReferenceLines = DEFAULT_REFERENCE_LINE_MIN_WIDTH,
  defaultBarColor,
  coloredBarOpacity,
  neutralBarOpacity,
  TooltipContent,
  ariaLabel = 'Bar chart',
  highlightedId = null,
  selectedId = null,
  onHighlightChange,
  onItemSelect,
  interactionActive = true,
}: BarChartProps) {
  const center = baseline === 'center';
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
  const zeroReference = referenceMarksZero(referenceLines);
  const showsValueBaselineLabel = center
    ? !zeroReference
    : showsRankedValueBaselineLabel(xDomain?.[0] ?? 0, referenceLines);
  const centerLabel = center ? formatReferenceValue(0) : undefined;

  const resolvePlotMargin = (
    resolvedOrientation: ResolvedBandChartOrientation,
    _plotItems: BarItem[],
  ) =>
    resolveRankedBarPlotMargin(resolvedOrientation, {
      margin,
      showsValueBaselineLabel,
      hasReferenceLineLabels: hasReferenceLabels,
      hasReferenceLineSublabels: hasReferenceSublabels,
      center,
      centerLabel,
    });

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

        const marks = markedBarValues(chartData);

        if (center) {
          const maxAbs = Math.max(1, ...marks.map((value) => Math.abs(value)));
          return [-maxAbs, maxAbs];
        }

        const maxValue = Math.max(...marks, 0);
        return [0, maxValue > 0 ? maxValue : 1];
      }}
      configureScales={
        center
          ? (scales, ctx) => {
              if (ctx.resolvedOrientation === 'horizontal') {
                scales.valueScale.range(resolveDivergingHorizontalValueScaleRange(ctx.innerWidth));
                return;
              }

              scales.valueScale.range(resolveDivergingVerticalValueScaleRange(ctx.innerHeight));
            }
          : undefined
      }
      categoryAxisProps={{
        getTickLabelStyle: (tick) => {
          const item = items.find((entry) => entry.id === tick);
          if (!item?.emphasized) {
            return undefined;
          }
          return { fontWeight: 600 };
        },
        isTickUnderlined: (tick) => items.find((entry) => entry.id === tick)?.underlined ?? false,
      }}
      chrome={(ctx) => {
        const rects = ctx.chartData.flatMap((item) => {
          const value = barMarkValue(item.value);
          if (value == null) {
            return [];
          }
          const rect = center
            ? divergingBarRectProps(ctx.resolvedOrientation, ctx.scales, item.id, value, 0)
            : rankedBarRectProps(ctx.resolvedOrientation, ctx.scales, item.id, value);
          return [{ id: item.id, rect }];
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
              label={centerLabel ?? formatReferenceValue(0)}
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

          <BarLayer
            orientation={ctx.resolvedOrientation}
            baseline={baseline}
            chartData={ctx.chartData}
            scales={ctx.scales}
            formatValue={formatValue}
            defaultBarColor={defaultBarColor}
            coloredBarOpacity={coloredBarOpacity}
            neutralBarOpacity={neutralBarOpacity}
          />

          {center ? (
            <BandCenterRule
              orientation={ctx.resolvedOrientation}
              position={ctx.scales.valueScale(0) ?? 0}
              innerWidth={ctx.innerWidth}
              innerHeight={ctx.innerHeight}
              label={ctx.resolvedOrientation === 'vertical' ? centerLabel : undefined}
            />
          ) : null}
        </>
      )}
    </BandChartPlot>
  );
}
