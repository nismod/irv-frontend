import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { CHART_BASELINE_COLOR } from '@/lib/playfair/legend/panel/chartLegendColors';

import type { RiskPopulationLadderReturnPeriods } from '@/pages/national/risk/population/fetchRiskPopulation';
import { FLOOD_RETURN_PERIOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';

/**
 * One continuous series from a population-risk ladder — finite return-period
 * values only, ordered by the flood years. A null year is omitted. Zero stays.
 * Average annual exposure is not a point on this curve.
 */
export function buildRiskPopulationReturnPeriodSeries(
  returnPeriods: RiskPopulationLadderReturnPeriods,
  label: string,
): ContinuousSeries {
  const points = FLOOD_RETURN_PERIOD_YEARS.flatMap((years) => {
    const value = returnPeriods[years];
    if (value == null || !Number.isFinite(value)) {
      return [];
    }
    return [{ x: Number(years), y: value }];
  });

  return {
    id: 'risk-population',
    label,
    points,
    stroke: CHART_BASELINE_COLOR,
  };
}
