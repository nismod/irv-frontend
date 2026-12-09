import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

import type { WindDisplayMode } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { km2Formatter } from '@/pages/national/shared/format/km2Format';

/** Affected share (%) — `%` sits in the number (callout value), not a separate unit label. */
const percentFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 1,
  trimZeros: true,
  suffix: '%',
});

/** Formatters keyed by display mode — map hover, ranking bar ends / tooltips, and RP curve. */
export function tropicalCycloneWindValueFormatter(displayMode: WindDisplayMode): NumberFormatter {
  switch (displayMode) {
    case 'area':
      return km2Formatter;
    case 'percentage':
      return percentFormatter;
  }
}
