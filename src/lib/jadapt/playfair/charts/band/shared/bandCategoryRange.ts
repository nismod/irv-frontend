import {
  BAND_CHART_BAND_PADDING,
  BAND_CHART_BAND_SIZE,
  BAND_CHART_VERTICAL_HEIGHT,
} from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';

/** d3 `scaleBand` padding — `outer` defaults to `inner` when omitted. */
export type BandScalePadding = {
  /** Fraction of step reserved between bands (`paddingInner`). */
  inner: number;
  /** End gutters as multiples of step (`paddingOuter`). */
  outer: number;
};

/**
 * Resolve inner/outer padding. When `outer` is omitted, both match `inner`
 * (same as d3 `.padding(p)`).
 */
export function resolveBandScalePadding(
  inner: number = BAND_CHART_BAND_PADDING,
  outer?: number,
): BandScalePadding {
  return { inner, outer: outer ?? inner };
}

/**
 * Category-axis range length so `scaleBand` bandwidth equals `bandSize`.
 * Uses d3: `step = bandSize / (1 − inner)`,
 * `range = step × (n − inner + 2 × outer)`.
 * Horizontal plot height — not vertical column thickness (that comes from width).
 */
export function bandCategoryRangeLength(
  itemCount: number,
  bandSize: number,
  padding: BandScalePadding | number = BAND_CHART_BAND_PADDING,
): number {
  const { inner, outer } =
    typeof padding === 'number'
      ? resolveBandScalePadding(padding)
      : resolveBandScalePadding(padding.inner, padding.outer);

  if (itemCount <= 0 || bandSize <= 0 || inner >= 1) {
    return 0;
  }

  const step = bandSize / (1 - inner);
  return step * (itemCount - inner + 2 * outer);
}

/**
 * Plot pixel height for a band chart.
 * Horizontal: category range from fixed `bandSize` + margins (grows with `n`).
 * Vertical: fixed height; column bandwidth is derived from measured width.
 */
export function resolveStandardBandPlotHeight(
  orientation: ResolvedBandChartOrientation,
  itemCount: number,
  plotMargin: ChartMargin,
  bandSize: number = BAND_CHART_BAND_SIZE,
  bandPadding: number = BAND_CHART_BAND_PADDING,
  bandPaddingOuter?: number,
): number {
  if (orientation === 'vertical') {
    return BAND_CHART_VERTICAL_HEIGHT;
  }

  return (
    bandCategoryRangeLength(
      itemCount,
      bandSize,
      resolveBandScalePadding(bandPadding, bandPaddingOuter),
    ) +
    plotMargin.top +
    plotMargin.bottom
  );
}
