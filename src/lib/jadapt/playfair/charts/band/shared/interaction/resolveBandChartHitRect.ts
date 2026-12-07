import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';

export type BandChartHitRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

/**
 * SVG-user hit layer covering the category strip plus plot and value gutters.
 * Horizontal: full row (name column + plot + bar-end gutter).
 * Vertical: full column (plot + category gutter below).
 */
export function resolveBandChartHitRect(
  orientation: ResolvedBandChartOrientation,
  margin: ChartMargin,
  innerWidth: number,
  innerHeight: number,
): BandChartHitRect {
  if (orientation === 'horizontal') {
    return {
      x: 0,
      y: margin.top,
      width: margin.left + innerWidth + margin.right,
      height: innerHeight,
    };
  }

  return {
    x: margin.left,
    y: 0,
    width: innerWidth,
    height: margin.top + innerHeight + margin.bottom,
  };
}
