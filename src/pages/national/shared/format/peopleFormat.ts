import { COMPACT_BAR_END_OPTIONS } from '@/lib/playfair/format/engine/compact';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';

/** Profile cells and tooltip counts. */
export const peopleCountFormatter = createNumberFormatter({ kind: 'integer' });

/** Bar-end marks and share-caption totals. */
export const compactPeopleFormatter = createNumberFormatter({
  kind: 'compact',
  ...COMPACT_BAR_END_OPTIONS,
});

/**
 * 0–100, up to one decimal (trailing zeros trimmed — `100%` not `100.0%`).
 * Map percentage mode, computed share captions, and Mix stack shares.
 */
export const peoplePercentFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 1,
  trimZeros: true,
  suffix: '%',
});
