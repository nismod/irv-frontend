import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { CHART_BASELINE_COLOR } from '@/lib/playfair/legend/panel/chartLegendColors';

import { RISK_POPULATION_CONCENTRATION_SERIES_LABEL } from '@/pages/national/risk/population/riskPopulationCopy';
import type { ConcentrationPoint } from '@/pages/national/shared/concentration/fetchConcentration';

/**
 * Map a country curve onto the Lorenz series. `cumulative_population_share`
 * is x and `value` is y. Both are 0–1 shares. A non-finite point is dropped.
 */
export function buildConcentrationCurveSeries(
  points: readonly ConcentrationPoint[],
): ContinuousSeries {
  return {
    id: 'baseline-protected',
    label: RISK_POPULATION_CONCENTRATION_SERIES_LABEL,
    stroke: CHART_BASELINE_COLOR,
    points: points.flatMap((point) => {
      const x = point.cumulative_population_share;
      const y = point.value;
      if (!Number.isFinite(x) || !Number.isFinite(y)) {
        return [];
      }
      return [{ x, y }];
    }),
  };
}
