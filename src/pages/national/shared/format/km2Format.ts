import { COMPACT_BAR_END_OPTIONS } from '@/lib/playfair/format/engine/compact';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';

/** Size-legend and axis unit for area figures. */
export const KM2_LABEL = 'km²';

/** Map hover, callout, profile, and bar-end figures — compact km². */
export const km2Formatter = createNumberFormatter({
  kind: 'compact',
  ...COMPACT_BAR_END_OPTIONS,
});
