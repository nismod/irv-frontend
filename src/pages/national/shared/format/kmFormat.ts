import { COMPACT_BAR_END_OPTIONS } from '@/lib/playfair/format/engine/compact';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';

/** Size-legend and axis unit for length figures. */
export const KM_LABEL = 'km';

/** Tooltip / callout / profile — compact above 1K. Unit glyph lives on labels. */
export const kmFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 1,
  compactFrom: 1000,
  compactDecimals: 2,
});

/** Ranking bar-end marks and share-caption totals — compact with fixed decimals. */
export const compactKmFormatter = createNumberFormatter({
  kind: 'compact',
  ...COMPACT_BAR_END_OPTIONS,
});
