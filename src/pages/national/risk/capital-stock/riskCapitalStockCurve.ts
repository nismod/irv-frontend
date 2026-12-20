import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { CHART_BASELINE_COLOR } from '@/lib/playfair/legend/panel/chartLegendColors';

import type { RiskCapitalStockLadderReturnPeriods } from '@/pages/national/risk/capital-stock/fetchRiskCapitalStock';
import { FLOOD_RETURN_PERIOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';

/**
 * One continuous series from a capital-stock ladder — finite return-period
 * values only, ordered by the flood years. A null year is omitted. Zero stays.
 * Average annual loss is not a point on this curve.
 */
export function buildRiskCapitalStockReturnPeriodSeries(
  returnPeriods: RiskCapitalStockLadderReturnPeriods,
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
    id: 'risk-capital-stock',
    label,
    points,
    stroke: CHART_BASELINE_COLOR,
  };
}
