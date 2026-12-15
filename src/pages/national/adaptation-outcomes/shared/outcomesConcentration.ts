import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import {
  CHART_BASELINE_COLOR,
  CHART_BENEFIT_COLOR,
} from '@/lib/playfair/legend/panel/chartLegendColors';

import {
  OUTCOMES_ADAPTED_SERIES_LABEL,
  OUTCOMES_BASELINE_SERIES_LABEL,
} from '@/pages/national/adaptation-outcomes/shared/outcomesCopy';
import type { ConcentrationPoint } from '@/pages/national/shared/concentration/fetchConcentration';

function toSeries(
  id: string,
  label: string,
  stroke: string,
  points: readonly ConcentrationPoint[],
): ContinuousSeries {
  return {
    id,
    label,
    stroke,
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

/** Baseline + adapted Lorenz series for Outcomes inequality charts. */
export function buildOutcomesConcentrationSeries(
  baselinePoints: readonly ConcentrationPoint[],
  adaptedPoints: readonly ConcentrationPoint[],
): ContinuousSeries[] {
  return [
    toSeries('baseline', OUTCOMES_BASELINE_SERIES_LABEL, CHART_BASELINE_COLOR, baselinePoints),
    toSeries('adapted', OUTCOMES_ADAPTED_SERIES_LABEL, CHART_BENEFIT_COLOR, adaptedPoints),
  ];
}
