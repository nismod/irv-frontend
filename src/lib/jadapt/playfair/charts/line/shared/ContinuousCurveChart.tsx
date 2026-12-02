import { useCallback, useMemo } from 'react';

import { continuousCurveChartMargin } from '@/lib/playfair/charts/line/shared/continuousAxisLayout';
import { ContinuousLinePlot } from '@/lib/playfair/charts/line/shared/ContinuousLinePlot';
import type { ContinuousScaleKind } from '@/lib/playfair/charts/line/shared/createContinuousScale';
import {
  continuousSeriesXDomain,
  continuousSeriesYDomain,
  normalizeContinuousSeries,
} from '@/lib/playfair/charts/line/shared/normalizeContinuousSeries';
import type { PlayfairChartTooltipProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type {
  ChartItemId,
  ContinuousLineSelection,
  ContinuousSeries,
  ContinuousSeriesHoverPayload,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';
import { ChartViewport } from '@/lib/playfair/charts/shared/viewport/ChartViewport';
import { continuousLineHoverTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/continuousLineHoverTooltipPreset';
import { formatCompact } from '@/lib/playfair/format/engine/compact';

export type ContinuousCurveChartProps = PlayfairChartTooltipProps<ContinuousSeriesHoverPayload> & {
  series: ContinuousSeries[];
  /** Log for return periods. Linear for an evenly read abscissa such as minutes. */
  xScaleKind: ContinuousScaleKind;
  /**
   * X ticks when the series is empty and the caller omitted `xTickValues`.
   * Log charts pass fixed decades. A linear chart omits this.
   */
  emptyXTickValues?: readonly number[];
  xDomain?: [number, number];
  yDomain?: [number, number];
  xAxisLabel?: string;
  yAxisLabel?: string;
  /**
   * Axis tick labels — keep short (no unit). Unit belongs on `xAxisLabel`.
   * Defaults to a rounded number.
   */
  formatXTick?: (value: number) => string;
  /**
   * Y tick labels. Omit for scale step-aware defaults (branded compact at
   * `|v| ≥ 1000`). Pass only for fixed recipes (e.g. Lorenz). Do not reuse
   * ranking bar-end formatters here.
   */
  formatYTick?: (value: number) => string;
  /** Tooltip X — may include units. Defaults to the tick format. */
  formatTooltipX?: (value: number) => string;
  /**
   * Tooltip Y — may be richer than ticks. Defaults to `formatCompact`
   * (single-value magnitude), not the axis tick-set formatter.
   */
  formatTooltipY?: (value: number) => string;
  /**
   * Exact X ticks / guides. Defaults to unique series abscissae.
   * Pass explicitly for an empty frame so the guides stay put.
   */
  xTickValues?: number[];
  /**
   * Selected x (e.g. return-period year). Paint only: tick underline + weight
   * and its vertical guide. Hover / `onSelect` do not set it.
   * A tick that is not on the axis never matches.
   */
  emphasizedX?: number;
  /**
   * Selected series for the persistent point marker at `emphasizedX`.
   * Peer dual curves pass the session facility id; omit for guide-only.
   */
  emphasizedSeriesId?: ChartItemId | null;
  /**
   * When set, x-tick labels select `{ x }` only; nearest-point plot clicks
   * select `{ x, seriesId }`. Tick and plot hover use provisional emphasis
   * (weight + colour, no underline). Omit for read-only curves.
   */
  onSelect?: (selection: ContinuousLineSelection) => void;
  height?: number;
  margin?: ChartMargin;
  /**
   * Overlay on an empty plot (axes still drawn). Prefer this over swapping
   * the whole block for a status panel.
   */
  emptyState?: string;
  /** Observe-only — does not gate the tooltip. */
  onHoverChange?: (datum: ContinuousSeriesHoverPayload | null) => void;
};

const DEFAULT_HEIGHT = 280;
/** Left gutter from tick-column + title-gap tokens — stable across Y tick lengths. */
const DEFAULT_MARGIN: ChartMargin = continuousCurveChartMargin();

/** Axis: bare numbers — the unit lives on the axis title. */
function defaultFormatXTick(value: number): string {
  return String(Math.round(value));
}

function emptyXDomain(ticks: readonly number[], xScaleKind: ContinuousScaleKind): [number, number] {
  const first = ticks[0];
  const last = ticks[ticks.length - 1];
  if (first != null && last != null && first !== last) {
    return [first, last];
  }
  return xScaleKind === 'log' ? [1, 1000] : [0, 1];
}

/**
 * One continuous curve. Callers pick the X scale.
 * Empty series still mounts axes and guides at a fixed height, with
 * `emptyState` over the plot, so a load does not collapse the frame.
 * Y includes zero when there are points.
 */
export function ContinuousCurveChart({
  series,
  xScaleKind,
  emptyXTickValues,
  xDomain: xDomainProp,
  yDomain: yDomainProp,
  xAxisLabel,
  yAxisLabel,
  formatXTick = defaultFormatXTick,
  formatYTick,
  formatTooltipX,
  formatTooltipY,
  xTickValues: xTickValuesProp,
  emphasizedX,
  emphasizedSeriesId = null,
  onSelect,
  height = DEFAULT_HEIGHT,
  margin = DEFAULT_MARGIN,
  emptyState,
  onHoverChange,
  TooltipContent,
}: ContinuousCurveChartProps) {
  const normalizedSeries = useMemo(() => normalizeContinuousSeries(series), [series]);
  const isEmpty = normalizedSeries.length === 0;

  const xTickValues = useMemo(() => {
    if (xTickValuesProp) {
      return xTickValuesProp;
    }
    if (isEmpty) {
      return emptyXTickValues ? [...emptyXTickValues] : [];
    }
    const abscissae = new Set<number>();
    for (const entry of normalizedSeries) {
      for (const point of entry.points) {
        abscissae.add(point.x);
      }
    }
    return [...abscissae].sort((left, right) => left - right);
  }, [emptyXTickValues, isEmpty, normalizedSeries, xTickValuesProp]);

  const xDomain = useMemo((): [number, number] => {
    if (xDomainProp) {
      return xDomainProp;
    }
    if (isEmpty) {
      return emptyXDomain(xTickValues, xScaleKind);
    }
    return continuousSeriesXDomain(normalizedSeries);
  }, [isEmpty, normalizedSeries, xDomainProp, xScaleKind, xTickValues]);

  const yDomain = useMemo((): [number, number] => {
    if (yDomainProp) {
      return yDomainProp;
    }
    if (isEmpty) {
      return [0, 1];
    }
    return continuousSeriesYDomain(normalizedSeries, { includeZero: true });
  }, [isEmpty, normalizedSeries, yDomainProp]);

  const tooltipFormatX = formatTooltipX ?? formatXTick;
  const tooltipFormatY = formatTooltipY ?? formatCompact;

  const renderDefaultTooltip = useCallback(
    (datum: ContinuousSeriesHoverPayload) =>
      continuousLineHoverTooltipPreset(datum, {
        formatX: tooltipFormatX,
        formatY: tooltipFormatY,
      }),
    [tooltipFormatX, tooltipFormatY],
  );

  return (
    <ChartViewport>
      {({ width }) => {
        const innerWidth = Math.max(0, width - margin.left - margin.right);
        const innerHeight = Math.max(0, height - margin.top - margin.bottom);

        return (
          <ContinuousLinePlot
            height={height}
            innerWidth={innerWidth}
            innerHeight={innerHeight}
            margin={margin}
            normalizedSeries={normalizedSeries}
            xDomain={xDomain}
            yDomain={yDomain}
            xScaleKind={xScaleKind}
            yScaleKind="linear"
            xAxisLabel={xAxisLabel}
            yAxisLabel={yAxisLabel}
            formatXTick={formatXTick}
            formatYTick={formatYTick}
            xTickValues={xTickValues}
            emphasizedX={emphasizedX}
            emphasizedSeriesId={emphasizedSeriesId}
            onSelect={onSelect}
            // Placeholder [0, 1] domain — hide ticks so 0/1 do not repeat.
            yTickValues={isEmpty ? [] : undefined}
            xGuideValues={xTickValues}
            showHoverCrosshair={!isEmpty}
            showPointMarkers={!isEmpty}
            emptyOverlay={isEmpty ? emptyState : undefined}
            renderDefaultTooltip={isEmpty ? undefined : renderDefaultTooltip}
            TooltipContent={isEmpty ? undefined : TooltipContent}
            onHoverChange={isEmpty ? undefined : onHoverChange}
          />
        );
      }}
    </ChartViewport>
  );
}
