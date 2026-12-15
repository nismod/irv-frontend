import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

import {
  DESIGN_FLOOD_YEARS,
  returnPeriodLabel,
} from '@/pages/national/shared/controls/returnPeriod';

/**
 * Design flood has no default, so the first option is the initial value.
 * Flood protection cost starts at central, the spec’s default.
 */
export const FLOOD_PROTECTION_TITLE = 'Flood-Protection';

export const FLOOD_PROTECTION_DESCRIPTION =
  'Increase river flood protection to a selected design standard in areas above a chosen urbanisation threshold. Users can set both the target protection level and the minimum settlement density to include in the scenario.';

export const URBANISATION_THRESHOLD_LABEL = 'Minimum Urbanisation Protection Threshold';

export const URBANISATION_THRESHOLD_INFO =
  'Select the minimum settlement density to receive increased flood protection; all denser areas are also included.';

export const DESIGN_FLOOD_PROTECTION_LABEL = 'Design Flood Protection';

export const DESIGN_FLOOD_INFO =
  'Select the target return-period standard for flood protection in included areas.';

export const DESIGN_FLOOD_LABELS: readonly string[] = DESIGN_FLOOD_YEARS.map(returnPeriodLabel);

export const FLOOD_PROTECTION_COST_LABEL = 'Flood Protection Cost';

export const FLOOD_PROTECTION_COST_INFO =
  'Select the cost estimate used in the adaptation appraisal: lower, central, or upper bound.';

export type FloodProtectionCost = 'lower' | 'central' | 'upper';

export const FLOOD_PROTECTION_COST_OPTIONS: SegmentedControlOption<FloodProtectionCost>[] = [
  { id: 'lower', label: 'Lower' },
  { id: 'central', label: 'Central' },
  { id: 'upper', label: 'Upper' },
];
