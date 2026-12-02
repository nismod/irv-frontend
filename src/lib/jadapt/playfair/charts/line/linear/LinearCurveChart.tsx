import { ContinuousCurveChart } from '@/lib/playfair/charts/line/shared/ContinuousCurveChart';
import type { ContinuousCurveChartProps } from '@/lib/playfair/charts/line/shared/ContinuousCurveChart';

type LinearCurveChartProps = Omit<ContinuousCurveChartProps, 'xScaleKind' | 'emptyXTickValues'>;

/**
 * Linear X and Y curve with point markers. Chart owns hover and a default tooltip.
 * Empty series still mounts the frame. Pass `xTickValues` so those guides stay;
 * an empty chart does not invent log decades. Optional `onSelect` — ticks pass
 * `{ x }` only; nearest-point clicks also pass `seriesId`. Y includes zero when
 * there are points.
 */
export function LinearCurveChart(props: LinearCurveChartProps) {
  return <ContinuousCurveChart {...props} xScaleKind="linear" />;
}
