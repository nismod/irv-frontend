import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';
import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

import { chartTitleWithRp } from '@/pages/national/shared/controls/returnPeriod';

/**
 * Sidebar card and pane header. Ranking titles use the measure-only slice label.
 * Facility type, RP, and threshold stay on ranking subtitles.
 */
export const SOCIAL_FACILITIES_TITLE = 'Facility Damage';

export const SOCIAL_FACILITIES_DESCRIPTION =
  'Direct damages to social infrastructure facilities. Impacts are estimated by combining flood hazard maps with depth–damage vulnerability curves.';

export const SOCIAL_FACILITY_TYPE_INFO = 'Select the facility type to display.';

export const SOCIAL_FACILITY_METRIC_LABEL = 'Metric';

export const SOCIAL_FACILITY_METRIC_INFO = 'Select how facility impacts are summarised.';

export type SocialFacilityMetric = 'ea_damages' | 'count_rp_threshold';

/** The spec names no default; the first option is the initial value. */
export const SOCIAL_FACILITY_METRIC_OPTIONS: SegmentedControlOption<SocialFacilityMetric>[] = [
  { id: 'ea_damages', label: 'Expected Annual Damages' },
  { id: 'count_rp_threshold', label: 'Damaged Facility Count' },
];

export const FLOOD_SCENARIO_INFO = 'Select the flood return period.';

export const DAMAGE_THRESHOLD_LABEL = 'Damage Threshold';

export const DAMAGE_THRESHOLD_INFO =
  'Select the minimum damage state used to count damaged facilities.';

export type DamageThreshold = 'moderate' | 'extensive' | 'complete';

export const DAMAGE_THRESHOLD_OPTIONS: SelectOption<DamageThreshold>[] = [
  { value: 'moderate', label: 'Moderate+' },
  { value: 'extensive', label: 'Extensive+' },
  { value: 'complete', label: 'Complete' },
];

/** Session / threshold-bar ids — same order as ``DAMAGE_THRESHOLD_OPTIONS``. */
export const DAMAGE_THRESHOLD_IDS: readonly DamageThreshold[] = DAMAGE_THRESHOLD_OPTIONS.map(
  (option) => option.value,
);
/** Size-legend / tooltip value unit for damaged-facility counts. */
export const SOCIAL_FACILITIES_COUNT_UNIT = 'facilities';

/**
 * RP-curve Y-axis and tooltip row label — sentence-case measure.
 * Keep `SOCIAL_FACILITIES_COUNT_UNIT` for value suffixes.
 */
export const SOCIAL_FACILITIES_CURVE_Y_AXIS = 'Damaged facilities';

/** RP curve title — measure + RP. Threshold stays on the subtitle. */
export const SOCIAL_FACILITIES_RETURN_PERIOD_CURVE_TITLE = chartTitleWithRp('Damaged Facilities');

export const SOCIAL_FACILITIES_RETURN_PERIOD_CURVE_EMPTY =
  'No damaged facilities across return periods for this place.';

/**
 * Dual-facility cumulative threshold chart (detail + overview). Distinct from
 * the RP curve title (`Damaged Facilities by RP`).
 */
export const SOCIAL_FACILITIES_THRESHOLD_CHART_TITLE = 'Damaged Facilities by Threshold';

export const SOCIAL_FACILITIES_THRESHOLD_CHART_EMPTY = 'No damaged facilities for this place.';

/** EAD StatCell label (Overview profile cells). */
export const SOCIAL_FACILITIES_EAD_CELL_LABEL = 'Expected Annual Damages';

/**
 * Detail EAD compare — hospitals vs schools at the place.
 * Distinct from ranking (`Expected Annual Damages` by region).
 */
export const SOCIAL_FACILITIES_EAD_BY_FACILITY_CHART_TITLE =
  'Expected Annual Damages by Facility Type';

export const SOCIAL_FACILITIES_EAD_BY_FACILITY_CHART_EMPTY =
  'No expected annual damages for this place.';

/** Select label for one damage threshold. */
export function socialFacilitiesThresholdLabel(threshold: DamageThreshold): string {
  return DAMAGE_THRESHOLD_OPTIONS.find((option) => option.value === threshold)?.label ?? threshold;
}

/**
 * Choropleth legend / hover / ranking title: measure noun only.
 * Facility type, RP, and damage threshold stay on card controls / subtitles.
 */
export function socialFacilitiesSliceLabel(metric: SocialFacilityMetric): string {
  if (metric === 'ea_damages') {
    return 'Expected Annual Damages';
  }
  return 'Damaged Count';
}
