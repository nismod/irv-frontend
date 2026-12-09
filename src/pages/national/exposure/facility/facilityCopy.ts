import { EDUCATIONAL_FACILITIES_MAP_MEASURE } from '@/pages/national/exposure/educational-facilities/educationalFacilitiesCopy';
import type { FacilityCard } from '@/pages/national/exposure/facility/facilityCard';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import { HEALTHCARE_FACILITIES_MAP_MEASURE } from '@/pages/national/exposure/healthcare-facilities/healthcareFacilitiesCopy';
import {
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';

/** Count noun for map hover (count), ranking Size (count), and profile cells. */
export const FACILITY_COUNT_UNIT_LABEL = 'facilities';

/**
 * Absolute place facility total: rate-chart inline metric, Selected idle,
 * and the count metric toggle.
 */
export const FACILITY_COUNT_CELL_LABEL = 'Facility Count';

/**
 * Tip for the inline Facility Count metric.
 * `pinned` means a map region pin; otherwise the country total.
 */
export function facilityCountCellInfo(pinned: boolean): string {
  return pinned
    ? 'The total number of facilities in the selected region.'
    : 'The total number of facilities in the selected country.';
}

/**
 * Composition chart title — measure + demographic split.
 * Rate unit stays on Size (`facilities per 100K`); place Facility Count sits
 * on the inline metrics StatCell.
 */
export const FACILITY_RATE_BY_GROUP_CHART_TITLE = 'Facilities by Population Group';

export const FACILITY_RATE_BY_GROUP_CHART_EMPTY = 'No facility rates for this place.';

/**
 * Paint order for the rate composition chart — same order as the Population
 * Group select (Total first).
 */
export const FACILITY_RATE_GROUPS: readonly DemographicGroup[] = DEMOGRAPHIC_GROUP_OPTIONS.map(
  (option) => option.value,
);

/**
 * Short axis labels for the rate composition chart.
 * Tooltips use the longer select option lines.
 */
const FACILITY_RATE_AXIS_LABEL: Record<DemographicGroup, string> = {
  total: 'Total',
  female: 'Female',
  male: 'Male',
  infant: 'Under 5',
  schoolage: '5–14',
  working: '15–64',
  childbearing: 'Females 15–49',
  elderly: '65+',
};

/** Axis noun for one demographic group on the rate composition chart. */
export function facilityRateAxisLabel(group: DemographicGroup): string {
  return FACILITY_RATE_AXIS_LABEL[group];
}

/**
 * Map hover/callout, ranking Size tip / tooltip unit, and rate composition
 * Size label. Count → `facilities`. Rate → `facilities per 100K` (single
 * line). Population group stays on the card control and rate ranking
 * subtitle. Pair with `mapLegendUnit: ""` so the color legend stays a bare
 * `facilitySliceLabel`.
 */
export function facilitySliceUnit(metric: FacilityMetric): string {
  if (metric === 'count') {
    return FACILITY_COUNT_UNIT_LABEL;
  }
  return 'facilities per 100K';
}

/**
 * Map hover/callout measure title — short card id (value line says facilities).
 * Color legend and ranking keep `facilitySliceLabel`.
 */
export function facilityMapMeasureTitle(card: FacilityCard): string {
  switch (card) {
    case 'healthcare-facilities':
      return HEALTHCARE_FACILITIES_MAP_MEASURE;
    case 'educational-facilities':
      return EDUCATIONAL_FACILITIES_MAP_MEASURE;
  }
}

/**
 * Ranking title and map color-legend measure for the plotted facility slice.
 * Count → `Facilities`. Rate → `Facilities per 100K` (group on subtitle /
 * card). Hover/callout measure uses `facilityMapMeasureTitle` instead.
 */
export function facilitySliceLabel(metric: FacilityMetric): string {
  if (metric === 'count') {
    return 'Facilities';
  }
  return 'Facilities per 100K';
}

/**
 * Demographic group sent on the series query.
 * Count is published only at ``total`` — ignore the session group.
 */
export function facilitySeriesDemographicGroup(
  metric: FacilityMetric,
  populationGroup: DemographicGroup,
): DemographicGroup {
  return metric === 'count' ? 'total' : populationGroup;
}
