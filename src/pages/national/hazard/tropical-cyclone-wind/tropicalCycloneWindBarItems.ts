import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import type { TropicalCycloneWindProfileThresholds } from '@/pages/national/hazard/tropical-cyclone-wind/fetchTropicalCycloneWind';
import { WIND_THRESHOLD_OPTIONS } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';

/**
 * Cumulative nested thresholds in card order. Omit `thresholds` for labelled
 * empty rows while the profile fetches. Ids are `WindThreshold` map controls.
 */
export function buildTropicalCycloneWindThresholdItems(
  thresholds?: TropicalCycloneWindProfileThresholds | null,
): BarItem[] {
  return WIND_THRESHOLD_OPTIONS.map(({ value, label }) => ({
    id: value,
    label,
    value: thresholds?.[value].value ?? null,
  }));
}
