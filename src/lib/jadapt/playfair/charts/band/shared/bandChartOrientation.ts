import type { BandChartOrientation } from '@/lib/playfair/charts/shared/interaction/chartTypes';

export type { BandChartOrientation };

export type ResolvedBandChartOrientation = 'horizontal' | 'vertical';

export function resolveBandChartOrientation(
  orientation: BandChartOrientation,
  containerWidthPx: number,
  verticalMinWidthPx: number,
): ResolvedBandChartOrientation {
  if (orientation === 'horizontal' || orientation === 'vertical') {
    return orientation;
  }

  return containerWidthPx >= verticalMinWidthPx ? 'vertical' : 'horizontal';
}
