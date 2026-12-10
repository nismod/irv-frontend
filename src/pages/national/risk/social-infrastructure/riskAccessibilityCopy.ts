import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';
import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

/**
 * Sidebar card and pane header. Map / ranking titles are measure-only;
 * population group lives on the card control and ranking/detail subtitles.
 * Facility, mode, and disruption stay on controls / subtitles.
 */
export const RISK_ACCESSIBILITY_TITLE = 'Disrupted Access';

export const RISK_ACCESSIBILITY_DESCRIPTION =
  'Population experiencing longer travel times to healthcare facilities or schools due to flooded routes and damaged buildings.';

export const RISK_ACCESSIBILITY_FACILITY_TYPE_INFO =
  'Choose whether to view accessibility disruptions to healthcare facilities or schools.';

export const RISK_ACCESSIBILITY_POPULATION_GROUP_INFO =
  'Select the demographic group used to assess accessibility disruptions.';

/**
 * Published disruption kinds. Match CSV metric suffixes
 * (``ea_people_facility_closed``, …).
 */
export type RiskAccessibilityDisruptionType = 'facility_closed' | 'route_disrupted' | 'isolated';

/** People counts vs travel-time increase (person-minutes). */
export type RiskAccessibilityMeasure = 'people' | 'travel_time_increase';

/**
 * Stored CSV metric ids returned by the profile and used as choropleth encoding.
 * Isolated has no travel-time row in the published package.
 */
export type RiskAccessibilityStoredMetric =
  | 'ea_people_facility_closed'
  | 'ea_people_route_disrupted'
  | 'ea_people_isolated'
  | 'ea_person_min_facility_closed'
  | 'ea_person_min_route_disrupted';

export const RISK_ACCESSIBILITY_DISRUPTION_LABEL = 'Disruption Type';

/** Short field info; option ``description`` lines carry the per-kind detail. */
export const RISK_ACCESSIBILITY_DISRUPTION_INFO =
  'How flooding disrupts access to the nearest facility.';

export const RISK_ACCESSIBILITY_DISRUPTION_OPTIONS: SelectOption<RiskAccessibilityDisruptionType>[] =
  [
    {
      value: 'facility_closed',
      label: 'Facility closed',
      description:
        'The nearest facility is closed by flood damage (moderate or worse), so people travel to one further away.',
    },
    {
      value: 'route_disrupted',
      label: 'Route disrupted',
      description: 'The nearest facility is open, but flooding makes the trip longer.',
    },
    {
      value: 'isolated',
      label: 'Isolated',
      description: 'No open facility can be reached.',
    },
  ];

export const RISK_ACCESSIBILITY_MEASURE_LABEL = 'Measure';

/**
 * Expected annual disruption (CSV `people_per_year` / `person_minutes_per_year`).
 * Control labels stay short; map / ranking use `riskAccessibilitySliceLabel`.
 */
export const RISK_ACCESSIBILITY_MEASURE_INFO =
  'Expected annual people whose access is disrupted, or expected extra travel time in person-minutes per year. Travel time weights long delays more than short ones.';

export const RISK_ACCESSIBILITY_MEASURE_OPTIONS: SegmentedControlOption<RiskAccessibilityMeasure>[] =
  [
    { id: 'people', label: 'People' },
    { id: 'travel_time_increase', label: 'Travel time increase' },
  ];

/** Size-legend / StatCell unit for people EAD metrics. */
export const RISK_ACCESSIBILITY_PEOPLE_UNIT = 'people/year';

/** Size-legend / StatCell unit for travel-time EAD metrics. */
export const RISK_ACCESSIBILITY_PERSON_MINUTES_UNIT = 'person-min/year';

/**
 * Size / tooltip unit for the active Measure (`people/year` /
 * `person-min/year`). Chart titles already name People Disrupted / Travel
 * Time Increase — Size stays the unit token only.
 */
export function riskAccessibilitySizeLegendLabel(measure: RiskAccessibilityMeasure): string {
  return measure === 'people'
    ? RISK_ACCESSIBILITY_PEOPLE_UNIT
    : RISK_ACCESSIBILITY_PERSON_MINUTES_UNIT;
}

/**
 * Short measure noun — Overview people composition and map/ranking people
 * titles. Exclusive AAL slices.
 */
export const RISK_ACCESSIBILITY_PEOPLE_DISRUPTED_TITLE = 'People Disrupted';

export const RISK_ACCESSIBILITY_PEOPLE_DISRUPTED_EMPTY = 'No disrupted access for this place.';

/**
 * Detail dual facility×disruption chart while Measure is People.
 * Distinct from the short Overview / map noun above.
 */
export const RISK_ACCESSIBILITY_PEOPLE_BY_FACILITY_CHART_TITLE =
  'People Disrupted by Facility & Disruption Type';

/**
 * Short measure noun — Overview travel scoreboard + map/ranking titles.
 */
export const RISK_ACCESSIBILITY_TRAVEL_TIME_TITLE = 'Travel Time Increase';

export const RISK_ACCESSIBILITY_TRAVEL_TIME_EMPTY = 'No travel-time increase for this place.';

/**
 * Detail dual facility×disruption chart while Measure is Travel time increase.
 * Closed / route only (no Isolated person-min row).
 */
export const RISK_ACCESSIBILITY_TRAVEL_BY_FACILITY_CHART_TITLE =
  'Travel Time Increase by Facility & Disruption Type';

/**
 * Detail population-group chart while Measure is People.
 * Bars = groups at session facility · mode · disruption.
 */
export const RISK_ACCESSIBILITY_PEOPLE_BY_GROUP_CHART_TITLE =
  'People Disrupted by Population Group';

/**
 * Detail population-group chart while Measure is Travel time increase.
 * Closed / route disruption only (session clamp excludes Isolated).
 */
export const RISK_ACCESSIBILITY_TRAVEL_BY_GROUP_CHART_TITLE =
  'Travel Time Increase by Population Group';

export const RISK_ACCESSIBILITY_GROUP_CHART_EMPTY = 'No population-group figures for this place.';

/**
 * Detail dual facility×mode chart while Measure is People.
 * Bars = Pedestrian / Motorised at session disruption · group.
 */
export const RISK_ACCESSIBILITY_PEOPLE_BY_FACILITY_MODE_CHART_TITLE =
  'People Disrupted by Facility & Travel Mode';

/**
 * Detail dual facility×mode chart while Measure is Travel time increase.
 */
export const RISK_ACCESSIBILITY_TRAVEL_BY_FACILITY_MODE_CHART_TITLE =
  'Travel Time Increase by Facility & Travel Mode';

export const RISK_ACCESSIBILITY_FACILITY_MODE_CHART_EMPTY =
  'No facility and travel-mode figures for this place.';

/** Measure-only nouns for map legend / ranking titles. */
const RISK_ACCESSIBILITY_SLICE_LABEL: Record<RiskAccessibilityMeasure, string> = {
  people: RISK_ACCESSIBILITY_PEOPLE_DISRUPTED_TITLE,
  travel_time_increase: RISK_ACCESSIBILITY_TRAVEL_TIME_TITLE,
};

/** Initial session encoding (Facility closed · People). Not a dismiss target. */
export const RISK_ACCESSIBILITY_ENCODING_HOME = {
  disruptionType: 'facility_closed',
  measure: 'people',
} as const satisfies {
  disruptionType: RiskAccessibilityDisruptionType;
  measure: RiskAccessibilityMeasure;
};

/** All disruption ids — people composition bar order. */
export const RISK_ACCESSIBILITY_DISRUPTION_IDS: readonly RiskAccessibilityDisruptionType[] =
  RISK_ACCESSIBILITY_DISRUPTION_OPTIONS.map((option) => option.value);

/** Disruptions with published travel-time rows (no Isolated). */
export const RISK_ACCESSIBILITY_TRAVEL_TIME_DISRUPTION_IDS = [
  'facility_closed',
  'route_disrupted',
] as const satisfies readonly Exclude<RiskAccessibilityDisruptionType, 'isolated'>[];

const PEOPLE_METRIC: Record<RiskAccessibilityDisruptionType, RiskAccessibilityStoredMetric> = {
  facility_closed: 'ea_people_facility_closed',
  route_disrupted: 'ea_people_route_disrupted',
  isolated: 'ea_people_isolated',
};

const TRAVEL_TIME_METRIC: Record<
  Exclude<RiskAccessibilityDisruptionType, 'isolated'>,
  RiskAccessibilityStoredMetric
> = {
  facility_closed: 'ea_person_min_facility_closed',
  route_disrupted: 'ea_person_min_route_disrupted',
};

/**
 * Compose the published metric id from UI disruption + measure.
 * Throws when Isolated is paired with travel-time increase (not published).
 */
export function storedRiskAccessibilityMetric(
  disruptionType: RiskAccessibilityDisruptionType,
  measure: RiskAccessibilityMeasure,
): RiskAccessibilityStoredMetric {
  if (measure === 'people') {
    return PEOPLE_METRIC[disruptionType];
  }
  if (disruptionType === 'isolated') {
    throw new Error('travel_time_increase is not published for isolated; use measure=people');
  }
  return TRAVEL_TIME_METRIC[disruptionType];
}

/**
 * Map / profile emphasis metric for the current session.
 * Coerces Isolated to people so a drifted session cannot throw in render.
 */
export function riskAccessibilityActiveMetric(
  disruptionType: RiskAccessibilityDisruptionType,
  measure: RiskAccessibilityMeasure,
): RiskAccessibilityStoredMetric {
  if (disruptionType === 'isolated') {
    return PEOPLE_METRIC.isolated;
  }
  return storedRiskAccessibilityMetric(disruptionType, measure);
}

/** Split a stored metric id back into UI disruption + measure. */
export function riskAccessibilityEncodingFromStoredMetric(metric: RiskAccessibilityStoredMetric): {
  disruptionType: RiskAccessibilityDisruptionType;
  measure: RiskAccessibilityMeasure;
} {
  if (metric.startsWith('ea_people_')) {
    return {
      disruptionType: metric.slice('ea_people_'.length) as RiskAccessibilityDisruptionType,
      measure: 'people',
    };
  }
  return {
    disruptionType: metric.slice('ea_person_min_'.length) as RiskAccessibilityDisruptionType,
    measure: 'travel_time_increase',
  };
}

/** Select label for one disruption type. */
export function riskAccessibilityDisruptionLabel(
  disruptionType: RiskAccessibilityDisruptionType,
): string {
  return (
    RISK_ACCESSIBILITY_DISRUPTION_OPTIONS.find((option) => option.value === disruptionType)
      ?.label ?? disruptionType
  );
}

/**
 * Map / ranking measure noun (`People Disrupted` / `Travel Time Increase`).
 * Population group stays on the card control and ranking/detail subtitles —
 * not in this title. Units stay on `sizeLegendLabel`.
 */
export function riskAccessibilitySliceLabel(measure: RiskAccessibilityMeasure): string {
  return RISK_ACCESSIBILITY_SLICE_LABEL[measure];
}
