import {
  BAND_CHART_HORIZONTAL_CATEGORY_COLUMN_PX,
  BAND_CHART_VERTICAL_PLOT_GUTTER,
} from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';

export const RANKED_BAR_VERTICAL_MARGIN: ChartMargin = {
  top: 24,
  right: 16,
  bottom: 56,
  left: BAND_CHART_VERTICAL_PLOT_GUTTER,
};

/**
 * Context/stacked horizontal base. Left matches ranked category column so
 * toggling chart types does not shift the y-axis. Right/top reserves come from
 * `resolveBandChartPlotMargins` + plot-margin features.
 */
export const CONTEXT_BAR_HORIZONTAL_MARGIN: ChartMargin = {
  top: 20,
  right: 16,
  bottom: 16,
  left: BAND_CHART_HORIZONTAL_CATEGORY_COLUMN_PX,
};

export const CONTEXT_BAR_VERTICAL_MARGIN: ChartMargin = {
  top: 20,
  right: 16,
  bottom: 56,
  left: BAND_CHART_VERTICAL_PLOT_GUTTER,
};

export const STACKED_BAR_HORIZONTAL_MARGIN: ChartMargin = CONTEXT_BAR_HORIZONTAL_MARGIN;

export const STACKED_BAR_VERTICAL_MARGIN: ChartMargin = CONTEXT_BAR_VERTICAL_MARGIN;

export function stackedBarMargin(orientation: ResolvedBandChartOrientation): ChartMargin {
  return orientation === 'vertical' ? STACKED_BAR_VERTICAL_MARGIN : STACKED_BAR_HORIZONTAL_MARGIN;
}
