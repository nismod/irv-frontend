import { CHART_BASELINE_COLOR } from '@/lib/playfair/charts/legend/chartLegendColors';
import type {
  ContinuousPoint,
  ContinuousSeries,
} from '@/lib/playfair/charts/shared/interaction/chartTypes';

/** Series after finite-point filter and ascending-x sort. */
export type NormalizedContinuousSeries = ContinuousSeries & {
  points: ContinuousPoint[];
};

/** Keep finite points and sort ascending by `x`. */
export function normalizeContinuousPoints(points: readonly ContinuousPoint[]): ContinuousPoint[] {
  return points
    .filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y))
    .slice()
    .sort((left, right) => left.x - right.x);
}

/** Normalize every series; drop series with no finite points. */
export function normalizeContinuousSeries(
  series: readonly ContinuousSeries[],
): NormalizedContinuousSeries[] {
  return series
    .map((entry) => ({
      ...entry,
      points: normalizeContinuousPoints(entry.points),
    }))
    .filter((entry) => entry.points.length > 0);
}

/** Stroke used for path and hover ring when the series omits `stroke`. */
export function resolveContinuousSeriesStroke(entry: Pick<ContinuousSeries, 'stroke'>): string {
  // Segment-1 blue — keep guide-line green free for explicit highlight accents.
  return entry.stroke ?? CHART_BASELINE_COLOR;
}

/**
 * Pick the point whose `x` is closest to a target — multi-series tooltip
 * comparison at a shared abscissa.
 */
export function findNearestContinuousPointByX(
  points: readonly ContinuousPoint[],
  targetX: number,
): ContinuousPoint {
  if (points.length === 0) {
    throw new Error('findNearestContinuousPointByX requires at least one point');
  }
  return points.reduce((best, point) =>
    Math.abs(point.x - targetX) < Math.abs(best.x - targetX) ? point : best,
  );
}

/** Y domain from series values; optional zero floor when all values are ≥ 0. */
export function continuousSeriesYDomain(
  series: readonly NormalizedContinuousSeries[],
  { includeZero = false }: { includeZero?: boolean } = {},
): [number, number] {
  const values = series.flatMap((entry) => entry.points.map((point) => point.y));
  if (values.length === 0) {
    return [0, 1];
  }
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = includeZero && min >= 0 ? 0 : min;
  const hi = max === lo ? lo + 1 : max;
  return [lo, hi];
}

/** X domain from series abscissae. */
export function continuousSeriesXDomain(
  series: readonly NormalizedContinuousSeries[],
): [number, number] {
  const values = series.flatMap((entry) => entry.points.map((point) => point.x));
  if (values.length === 0) {
    return [0, 1];
  }
  const min = Math.min(...values);
  const max = Math.max(...values);
  return max === min ? [min, min + 1] : [min, max];
}
