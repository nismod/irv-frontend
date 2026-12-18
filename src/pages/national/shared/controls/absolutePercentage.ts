import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

/**
 * Totals vs percentages for national layer controls (population, capital stock).
 * Labels are the spec’s option lines. Values are the control ids.
 */
export type AbsolutePercentageMode = 'absolute' | 'percentage';

export const ABSOLUTE_PERCENTAGE_LABEL = 'Display Mode';

export const ABSOLUTE_PERCENTAGE_INFO = 'Show values as totals or percentages.';

export const ABSOLUTE_PERCENTAGE_OPTIONS: SegmentedControlOption<AbsolutePercentageMode>[] = [
  { id: 'absolute', label: 'Absolute' },
  { id: 'percentage', label: 'Percentage' },
];
