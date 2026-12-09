import { COMPACT_BAR_END_OPTIONS } from '@/lib/playfair/format/engine/compact';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';

/** Absolute facility counts — whole numbers. */
export const facilityCountFormatter = createNumberFormatter({
  kind: 'integer',
});

/** Ranking bar-end for counts — compact when large. */
export const facilityCountBarEndFormatter = createNumberFormatter({
  kind: 'compact',
  ...COMPACT_BAR_END_OPTIONS,
});

/** Facilities per 100K people — one decimal place. */
export const facilityRateFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 1,
});

/** Formatters for the active map / ranking metric. */
export function facilityFormatters(metric: FacilityMetric): {
  formatValue: NumberFormatter;
  formatBarEnd: NumberFormatter;
} {
  if (metric === 'count') {
    return {
      formatValue: facilityCountFormatter,
      formatBarEnd: facilityCountBarEndFormatter,
    };
  }
  return {
    formatValue: facilityRateFormatter,
    formatBarEnd: facilityRateFormatter,
  };
}
