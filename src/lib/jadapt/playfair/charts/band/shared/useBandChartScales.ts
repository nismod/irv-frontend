import { resolveBandScalePadding } from '@/lib/playfair/charts/band/shared/bandCategoryRange';
import { BAND_CHART_BAND_PADDING } from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import {
  scaleBand,
  scaleLinear,
  type ScaleBand,
  type ScaleLinear,
} from '@/lib/playfair/charts/shared/visxComposedExports';

type UseBandChartScalesInput = {
  orientation: ResolvedBandChartOrientation;
  categoryIds: string[];
  valueDomain: [number, number];
  innerWidth: number;
  innerHeight: number;
  /** `scaleBand` paddingInner. When `bandPaddingOuter` is omitted, outer matches. */
  bandPadding?: number;
  /** `scaleBand` paddingOuter. Defaults to `bandPadding`. */
  bandPaddingOuter?: number;
  /** Shifts vertical category bands right so slanted first-column labels fit. */
  categoryRangeInsetLeft?: number;
};

export type BandChartScales = {
  categoryScale: ScaleBand<string>;
  valueScale: ScaleLinear<number, number>;
  bandwidth: number;
};

export function createBandChartScales({
  orientation,
  categoryIds,
  valueDomain,
  innerWidth,
  innerHeight,
  bandPadding = BAND_CHART_BAND_PADDING,
  bandPaddingOuter,
  categoryRangeInsetLeft = 0,
}: UseBandChartScalesInput): BandChartScales {
  const { inner, outer } = resolveBandScalePadding(bandPadding, bandPaddingOuter);
  const categoryScale = scaleBand<string>()
    .domain(categoryIds)
    .paddingInner(inner)
    .paddingOuter(outer);

  const valueScale = scaleLinear<number>().domain(valueDomain);

  if (orientation === 'horizontal') {
    categoryScale.range([0, innerHeight]);
    valueScale.range([0, innerWidth]);
  } else {
    const leftInset = Math.max(0, categoryRangeInsetLeft);
    categoryScale.range([leftInset, innerWidth]);
    valueScale.range([innerHeight, 0]);
  }

  return {
    categoryScale,
    valueScale,
    bandwidth: categoryScale.bandwidth(),
  };
}
