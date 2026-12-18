import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

/**
 * Sidebar card and pane header. The chart title names the metric.
 * Does not repeat the dropdown (`Area`, `Cost`).
 */
export const MANGROVES_TITLE = 'Mangrove Restoration';

export const MANGROVES_DESCRIPTION =
  'Potential areas for mangrove restoration that could help reduce coastal flooding. Opportunities are classified by shoreline condition, reflecting differing restoration and coastal-management requirements.';

export const SHORELINE_CONDITION_LABEL = 'Shoreline Condition';

export const SHORELINE_CONDITION_INFO =
  'Select the shoreline condition for potential mangrove restoration.';

export const RESTORATION_APPROACH_LABEL = 'Restoration Approach';

export const RESTORATION_APPROACH_INFO = 'Select the restoration approach used to estimate costs.';

export type ShorelineCondition = 'total' | 'accreting' | 'static_moderate_retreat' | 'fast_retreat';

/** The spec names no default; the first option is the initial value. */
export const SHORELINE_CONDITION_OPTIONS: SelectOption<ShorelineCondition>[] = [
  { value: 'total', label: 'All' },
  { value: 'accreting', label: 'Accreting' },
  {
    value: 'static_moderate_retreat',
    label: 'Static or Moderately Retreating',
  },
  { value: 'fast_retreat', label: 'Fast Retreating' },
];
