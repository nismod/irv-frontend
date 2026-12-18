import type { RiverFloodingProfileMetrics } from '@/pages/national/hazard/river-flooding/fetchRiverFlooding';
import {
  RIVER_FLOOD_METRIC_OPTIONS,
  riverFloodSliceLabel,
  riverFloodSliceUnit,
  type RiverFloodMetric,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { riverFloodValueFormatter } from '@/pages/national/hazard/river-flooding/riverFloodingFormat';

export type RiverFloodingProfileCell = {
  metric: RiverFloodMetric;
  label: string;
  /** Formatted value, or null when the fact is missing. `%` stays in this string. */
  valueText: string | null;
  /** Word unit beside the figure. Omit when `%` is already in `valueText`. */
  unit?: string;
};

function riverFloodProfileUnit(metric: RiverFloodMetric): string | undefined {
  const unit = riverFloodSliceUnit(metric);
  return unit || undefined;
}

/** StatCell view-models in card metric order. The unit is a noun beside the figure. */
export function buildRiverFloodingProfileCells(
  metrics: RiverFloodingProfileMetrics,
): RiverFloodingProfileCell[] {
  return RIVER_FLOOD_METRIC_OPTIONS.map(({ value: metric }) => {
    const amount = metrics[metric].value;
    const valueText =
      amount == null || !Number.isFinite(amount) ? null : riverFloodValueFormatter(metric)(amount);
    return {
      metric,
      label: riverFloodSliceLabel(metric),
      valueText,
      unit: riverFloodProfileUnit(metric),
    };
  });
}

/** Same cell labels with empty values — holds layout while the profile fetches. */
export function riverFloodingProfilePendingCells(): RiverFloodingProfileCell[] {
  return RIVER_FLOOD_METRIC_OPTIONS.map(({ value: metric }) => ({
    metric,
    label: riverFloodSliceLabel(metric),
    valueText: null,
    unit: riverFloodProfileUnit(metric),
  }));
}
