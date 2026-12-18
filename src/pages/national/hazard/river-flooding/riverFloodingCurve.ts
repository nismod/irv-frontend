import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { CHART_BASELINE_COLOR } from '@/lib/playfair/legend/panel/chartLegendColors';

import type { RiverFloodingLadderReturnPeriods } from '@/pages/national/hazard/river-flooding/fetchRiverFlooding';
import {
  riverFloodSliceLabel,
  type RiverFloodMetric,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { FLOOD_RETURN_PERIOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';

/**
 * One continuous series from a ladder payload — finite RP values only,
 * ordered by ``FLOOD_RETURN_PERIOD_YEARS``.
 */
export function buildRiverFloodingReturnPeriodSeries(
  returnPeriods: RiverFloodingLadderReturnPeriods,
  metric: RiverFloodMetric,
  {
    id = 'river-flooding',
    label = riverFloodSliceLabel(metric),
  }: { id?: string; label?: string } = {},
): ContinuousSeries {
  const points = FLOOD_RETURN_PERIOD_YEARS.flatMap((years) => {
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
