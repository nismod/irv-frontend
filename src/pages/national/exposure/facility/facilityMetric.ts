import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

import { FACILITY_COUNT_CELL_LABEL } from '@/pages/national/exposure/facility/facilityCopy';

/**
 * Facility metric shared by Healthcare facilities and Educational facilities.
 * Count option reuses `FACILITY_COUNT_CELL_LABEL`. Values are the linked-data
 * ids. The spec names no default; the first option is the initial value.
 */

export const FACILITY_METRIC_LABEL = 'Metric';

export const FACILITY_METRIC_INFO = 'Show total facilities or facilities per 100,000 people.';

export const FACILITY_POPULATION_GROUP_INFO =
  'Select the demographic group used to calculate facilities per 100,000 people.';

export type FacilityMetric = 'count' | 'per_100k';

export const FACILITY_METRIC_OPTIONS: SegmentedControlOption<FacilityMetric>[] = [
  { id: 'count', label: FACILITY_COUNT_CELL_LABEL },
  { id: 'per_100k', label: 'Per 100K People' },
];
