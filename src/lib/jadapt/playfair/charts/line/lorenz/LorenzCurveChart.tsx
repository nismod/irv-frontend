import { useCallback, useMemo } from 'react';

import { lorenzEqualityLineStyle } from '@/lib/playfair/charts/line/lorenz/lorenzEqualityLine';
import { continuousCurveChartMargin } from '@/lib/playfair/charts/line/shared/continuousAxisLayout';
import { ContinuousLinePlot } from '@/lib/playfair/charts/line/shared/ContinuousLinePlot';
import { normalizeContinuousSeries } from '@/lib/playfair/charts/line/shared/normalizeContinuousSeries';
import type { PlayfairChartTooltipProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type {
  ContinuousSeries,
  ContinuousSeriesHoverPayload,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';
import { ChartViewport } from '@/lib/playfair/charts/shared/viewport/ChartViewport';
import { curveMonotoneX, LinePath } from '@/lib/playfair/charts/shared/visxComposedExports';
import { continuousLineHoverTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/continuousLineHoverTooltipPreset';
import { formatDecimal } from '@/lib/playfair/format/engine/compact';

export type { ContinuousSeries, ContinuousSeriesHoverPayload };

type LorenzCurveChartProps = PlayfairChartTooltipProps<ContinuousSeriesHoverPayload> & {
  series: ContinuousSeries[];
  showEqualityLine?: boolean;
  xDomain?: [number, number];
  yDomain?: [number, number];
  xAxisLabel?: string;
  yAxisLabel?: string;
  formatAxisTick?: (value: number) => string;
  /**
   * With `tooltipYLabel`, the hover title is the series name and each share
   * is a labeled row. Omit both to keep formatted x as the title.
   */
  tooltipXLabel?: string;
  tooltipYLabel?: string;
  height?: number;
  margin?: ChartMargin;
  /**
   * Message over an empty unit square. Axes and the equality line stay
   * mounted. Omit it and an empty series renders nothing.
   */
  emptyState?: string;
  /**
   * Marker on every point. Leave this off for a percentile grid; hover
   * still marks the nearest point.
   */
  showPointMarkers?: boolean;
  /** Observe-only — does not gate the tooltip. */
  onHoverChange?: (datum: ContinuousSeriesHoverPayload | null) => void;
};

/** Match return-period `ContinuousCurveChart` default plot height. */
const DEFAULT_HEIGHT = 280;
/** Same left gutter as return-period curves; slightly taller top for the unit square. */
const DEFAULT_MARGIN: ChartMargin = continuousCurveChartMargin({ top: 20 });
const EQUALITY_LINE = [
  { x: 0, y: 0 },
  { x: 1, y: 1 },
];

/**
 * Lorenz-style concentration curve on the unit square with optional equality
 * diagonal. Chart owns hover and a default tooltip; pass `TooltipContent` to
 * override. Compatible with Mark-style `(cumulative_share, value)` series.
 * An empty series with `emptyState` keeps the unit square and the equality
 * line, and draws the message over the plot.
 */
export function LorenzCurveChart({
  series,
  showEqualityLine = true,
  xDomain = [0, 1],
  yDomain = [0, 1],
  xAxisLabel,
  yAxisLabel,
  formatAxisTick = (value) => formatDecimal(value, 1),
  tooltipXLabel,
  tooltipYLabel,
  height = DEFAULT_HEIGHT,
  margin = DEFAULT_MARGIN,
  emptyState,
  showPointMarkers = false,
  onHoverChange,
  TooltipContent,
}: LorenzCurveChartProps) {
  const normalizedSeries = useMemo(() => normalizeContinuousSeries(series), [series]);

  const renderDefaultTooltip = useCallback(
    (datum: ContinuousSeriesHoverPayload) =>
      continuousLineHoverTooltipPreset(datum, {
        formatX: formatAxisTick,
        formatY: formatAxisTick,
        xLabel: tooltipXLabel,
        yLabel: tooltipYLabel,
      }),
    [formatAxisTick, tooltipXLabel, tooltipYLabel],
  );

  const isEmpty = normalizedSeries.length === 0;
  if (isEmpty && emptyState === undefined) {
    return null;
  }

  return (
    <ChartViewport>
      {({ width }) => {
        const innerWidth = Math.max(0, width - margin.left - margin.right);
        const innerHeight = Math.max(0, height - margin.top - margin.bottom);
        const equality = lorenzEqualityLineStyle();

        return (
          <ContinuousLinePlot
            height={height}
            innerWidth={innerWidth}
            innerHeight={innerHeight}
            margin={margin}
            normalizedSeries={normalizedSeries}
            xDomain={xDomain}
            yDomain={yDomain}
            xAxisLabel={xAxisLabel}
            yAxisLabel={yAxisLabel}
            formatXTick={formatAxisTick}
            formatYTick={formatAxisTick}
            renderGuides={
              showEqualityLine
                ? ({ xScale, yScale }) => (
                    <LinePath
                      data={EQUALITY_LINE}
                      x={(point) => xScale(point.x) ?? 0}
                      y={(point) => yScale(point.y) ?? 0}
                      curve={curveMonotoneX}
                      stroke={equality.stroke}
                      strokeWidth={equality.strokeWidth}
                      strokeDasharray={equality.strokeDasharray}
                      pointerEvents="none"
                    />
                  )
                : undefined
            }
            showHoverCrosshair={!isEmpty}
            showPointMarkers={showPointMarkers && !isEmpty}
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
