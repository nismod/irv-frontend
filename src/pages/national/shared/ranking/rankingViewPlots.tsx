import type { ReactNode } from 'react';

import { ChartPlotSwap } from '@/lib/playfair/charts/shared/viewport/ChartPlotSwap';

type RankingViewPlotsProps = {
  showMix: boolean;
  magnitude: ReactNode;
  mix: ReactNode;
};

/**
 * Magnitude ↔ Mix keep-alive for ranking charts via playfair `ChartPlotSwap`.
 * Inactive plot stays width-measurable so `ChartViewport` does not blank a frame.
 */
export function RankingViewPlots({ showMix, magnitude, mix }: RankingViewPlotsProps) {
  return <ChartPlotSwap active={showMix ? 'b' : 'a'} a={magnitude} b={mix} />;
}
