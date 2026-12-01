import { scaleLinear, scaleLog } from '@/lib/playfair/charts/shared/visxComposedExports';

export type ContinuousScaleKind = 'linear' | 'log';

export type ContinuousScale = ReturnType<typeof scaleLinear<number>>;

/**
 * Shared linear / log scales for continuous-line plot and voronoi hover.
 * Log domains stay exact (callers pass tickValues for discrete RPs); linear
 * extents are `.nice()` so d3 emits round tick steps.
 */
export function createContinuousScale(
  kind: ContinuousScaleKind,
  domain: [number, number],
  range: [number, number],
): ContinuousScale {
  if (kind === 'log') {
    const [lo, hi] = domain;
    const safeLo = lo <= 0 ? Math.min(hi, 1) * 0.1 || 0.1 : lo;
    return scaleLog<number>().domain([safeLo, hi]).range(range).clamp(true);
  }
  return scaleLinear<number>().domain(domain).range(range).nice();
}
