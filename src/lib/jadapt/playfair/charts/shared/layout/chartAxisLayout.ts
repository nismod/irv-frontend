import { CHART_AXIS_BOTTOM_RESERVE } from '@/lib/playfair/charts/theme/chartThemeTokens';

import type { ChartMargin } from './ChartMargin';

/** Default margins for cartesian year / continuous series charts. */
export const CHART_SERIES_MARGIN: ChartMargin = {
  top: 30,
  right: 20,
  bottom: CHART_AXIS_BOTTOM_RESERVE,
  left: 48,
};

/** Default margins for compact numeric brush charts (`brush/shared/layout`). */
export const CHART_BRUSH_MARGIN: ChartMargin = {
  top: 20,
  right: 30,
  bottom: CHART_AXIS_BOTTOM_RESERVE,
  left: 50,
};
