import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

import type { RiverFloodMetric } from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { km2Formatter } from '@/pages/national/shared/format/km2Format';

/** Area flooded (%) — `%` sits in the number (callout value), not a separate unit label. */
const percentFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 1,
  trimZeros: true,
  suffix: '%',
});

/** Flood depth (m) — unit lives on the callout / size legend. */
const depthFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 2,
});

/** Formatters keyed by metric — map hover, ranking bar ends / tooltips, and RP curve. */
export function riverFloodValueFormatter(metric: RiverFloodMetric): NumberFormatter {
  switch (metric) {
    case 'flooded_area':
      return km2Formatter;
    case 'area_flooded_percentage':
      return percentFormatter;
    case 'mean_flood_depth':
    case 'p90_flood_depth':
      return depthFormatter;
  }
}
