import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';
import {
  CHART_PURPLE_COLOR,
  CHART_YELLOW_COLOR,
} from '@/lib/playfair/legend/panel/chartLegendColors';

/**
 * Demographic groups shared by Exposure, Vulnerability, and Risk.
 * Labels are the spec’s option lines. Values are the linked-data ids.
 * The spec names no default; the first option is the initial value.
 */
export const DEMOGRAPHIC_GROUP_LABEL = 'Population Group';

export type DemographicGroup =
  'total' | 'female' | 'male' | 'infant' | 'schoolage' | 'working' | 'childbearing' | 'elderly';

/** Female / Male peer pair on Sex composition charts (not age ladders). */
export type DemographicSex = 'female' | 'male';

/**
 * Female yellow + male purple — peers, not gender-cliché pink/blue.
 * Product rule: whenever Female and Male are painted as a peer pair
 * (Exposure / Risk Sex doughnuts and Compare bars), use this map. Age and
 * other demographic ladders keep paint-order / Mix identity. Do not reuse
 * Facility Type blue/teal or benefit green.
 */
export const DEMOGRAPHIC_SEX_COLOR: Record<DemographicSex, string> = {
  female: CHART_YELLOW_COLOR,
  male: CHART_PURPLE_COLOR,
};

export const DEMOGRAPHIC_GROUP_OPTIONS: SelectOption<DemographicGroup>[] = [
  { value: 'total', label: 'Total' },
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'infant', label: 'Children Under 5' },
  { value: 'schoolage', label: 'School-Age Children (5–14)' },
  { value: 'working', label: 'Working-Age (15–64)' },
  { value: 'childbearing', label: 'Female Aged 15–49' },
  { value: 'elderly', label: 'Older (65+)' },
];

/** Select / legend label for one demographic group. */
export function demographicGroupLabel(group: DemographicGroup): string {
  return DEMOGRAPHIC_GROUP_OPTIONS.find((option) => option.value === group)?.label ?? group;
}
