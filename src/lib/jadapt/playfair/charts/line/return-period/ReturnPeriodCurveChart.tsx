import { ContinuousCurveChart } from '@/lib/playfair/charts/line/shared/ContinuousCurveChart';
import type { ContinuousCurveChartProps } from '@/lib/playfair/charts/line/shared/ContinuousCurveChart';

export type {
  ContinuousSeries,
  ContinuousSeriesHoverPayload,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';

type ReturnPeriodCurveChartProps = Omit<
  ContinuousCurveChartProps,
  'xScaleKind' | 'emptyXTickValues'
>;

/** Generic log decades when empty and the caller omitted `xTickValues`. */
const EMPTY_LOG_X_TICKS = [1, 10, 100, 1000];

/**
 * Return-period (hazard frequency) curve — log-scaled X, linear Y, point markers.
 * Chart owns hover and a default tooltip. Use for return-period ladders and similar
 * loss–frequency series; not a Lorenz chart.
 *
 * Empty series still mounts axes + guides at a fixed height with `emptyState`
 * overlay so metric switches do not jump layout. Omitted ticks fall back to
 * log decades. Pass `emphasizedX` to emphasize that year's tick and vertical
 * guide (paint only). Pass `emphasizedSeriesId` for a persistent selected
 * point on that series. Pass `onSelect` — ticks `{ x }` only; plot hits also
 * include `seriesId`.
 */
export function ReturnPeriodCurveChart({
  xAxisLabel = 'Return period (years)',
  ...props
}: ReturnPeriodCurveChartProps) {
  return (
    <ContinuousCurveChart
      {...props}
      xAxisLabel={xAxisLabel}
      xScaleKind="log"
      emptyXTickValues={EMPTY_LOG_X_TICKS}
    />
  );
}
