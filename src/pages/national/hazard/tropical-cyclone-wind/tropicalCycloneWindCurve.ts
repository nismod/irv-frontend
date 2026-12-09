import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { CHART_BASELINE_COLOR } from '@/lib/playfair/legend/panel/chartLegendColors';

import type { TropicalCycloneWindLadderReturnPeriods } from '@/pages/national/hazard/tropical-cyclone-wind/fetchTropicalCycloneWind';
import { TROPICAL_CYCLONE_WIND_EXPOSED_AREA_TITLE } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { WIND_RETURN_PERIOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';

/**
 * One continuous series from a ladder payload — finite RP values only,
 * ordered by ``WIND_RETURN_PERIOD_YEARS``.
 */
export function buildTropicalCycloneWindReturnPeriodSeries(
  returnPeriods: TropicalCycloneWindLadderReturnPeriods,
  {
    id = 'tropical-cyclone-wind',
    label = TROPICAL_CYCLONE_WIND_EXPOSED_AREA_TITLE,
  }: { id?: string; label?: string } = {},
): ContinuousSeries {
  const points = WIND_RETURN_PERIOD_YEARS.flatMap((years) => {
    const value = returnPeriods[years];
    if (value == null || !Number.isFinite(value)) {
      return [];
    }
    return [{ x: Number(years), y: value }];
  });

  return {
    id,
    label,
    points,
    stroke: CHART_BASELINE_COLOR,
  };
}
