import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';
import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

import {
  WEALTH_GROUP_OPTIONS,
  type WealthGroup,
} from '@/pages/national/shared/controls/wealthGroups';

/**
 * Subnational metric controls for the Adaptation Outcomes drawer.
 * Values are the linked-data ids. Visible labels are words, not those ids.
 * The spec names no default; the first option in each list is the initial value.
 * The first metric’s visible label is Adaptation Cost.
 */

export const OUTCOME_METRIC_LABEL = 'Metric';

export const OUTCOME_METRIC_INFO =
  'Select the adaptation outcome metric to display across subnational areas.';

export type OutcomeMetric = 'adaptation_cost' | 'adaptation_benefits' | 'benefit_cost_ratio';

export const OUTCOME_METRIC_OPTIONS: SelectOption<OutcomeMetric>[] = [
  { value: 'adaptation_cost', label: 'Adaptation Cost' },
  { value: 'adaptation_benefits', label: 'Adaptation Benefits' },
  { value: 'benefit_cost_ratio', label: 'Benefit–Cost Ratio' },
];

export const BENEFIT_KIND_LABEL = 'Benefits';

export const BENEFIT_KIND_INFO =
  'Choose whether to display the economic or social benefits of adaptation.';

export type BenefitKind = 'economic' | 'social';

export const BENEFIT_KIND_OPTIONS: SegmentedControlOption<BenefitKind>[] = [
  { id: 'economic', label: 'Economic' },
  { id: 'social', label: 'Social' },
];

export const OUTCOME_SECTOR_LABEL = 'Sector';

export const OUTCOME_SECTOR_INFO =
  'Select the sector for avoided economic losses and the benefit–cost ratio.';

export type OutcomeSector = 'residential' | 'non_residential' | 'infrastructure' | 'total';

export const OUTCOME_SECTOR_OPTIONS: SelectOption<OutcomeSector>[] = [
  { value: 'residential', label: 'Residential' },
  { value: 'non_residential', label: 'Non-residential' },
  { value: 'infrastructure', label: 'Infrastructure' },
  { value: 'total', label: 'Total' },
];

export const OUTCOME_WEALTH_GROUP_LABEL = 'Wealth Group';

export const OUTCOME_WEALTH_GROUP_INFO =
  'Select the wealth group for which the change in flood exposure is displayed.';

export type OutcomeWealthGroup = 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'total';

/**
 * Quintile names match Vulnerability and Risk. Total is local: that shared
 * list’s extra option is Poorest 40%, which outcomes does not plot.
 */
export const OUTCOME_WEALTH_GROUP_OPTIONS: SelectOption<OutcomeWealthGroup>[] = [
  ...WEALTH_GROUP_OPTIONS.filter(
    (option): option is SelectOption<Exclude<WealthGroup, 'bottom_40'>> =>
      option.value !== 'bottom_40',
  ),
  { value: 'total', label: 'Total' },
];
