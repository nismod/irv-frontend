import {
  CHART_NEGATIVE_DELTA_COLOR,
  CHART_POSITIVE_DELTA_COLOR,
} from '@/lib/playfair/charts/legend/chartLegendColors';

/** Sign-colored swatch fill for diverging deltas when the row has no explicit `color`. */
export function resolveSignDeltaColor(value: number): string {
  if (value > 0) {
    return CHART_POSITIVE_DELTA_COLOR;
  }

  if (value < 0) {
    return CHART_NEGATIVE_DELTA_COLOR;
  }

  return CHART_POSITIVE_DELTA_COLOR;
}
