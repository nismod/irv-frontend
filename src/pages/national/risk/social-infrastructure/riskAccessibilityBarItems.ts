import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import type { RiskAccessibilityProfileResponse } from '@/pages/national/risk/social-infrastructure/fetchRiskAccessibility';
import {
  RISK_ACCESSIBILITY_DISRUPTION_IDS,
  RISK_ACCESSIBILITY_TRAVEL_TIME_DISRUPTION_IDS,
  riskAccessibilityDisruptionLabel,
  type RiskAccessibilityDisruptionType,
  type RiskAccessibilityMeasure,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import type {
  PlaceCompositionRow,
  PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import {
  DEMOGRAPHIC_GROUP_OPTIONS,
  demographicGroupLabel,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';
import type { FacilityType } from '@/pages/national/shared/controls/facilityType';
import {
  TRAVEL_MODE_OPTIONS,
  travelModeLabel,
  type TravelMode,
} from '@/pages/national/shared/controls/travelMode';

/** One demographic group's place profile for the group-compare ladder. */
export type RiskAccessibilityProfileByGroupEntry = {
  group: DemographicGroup;
  data: RiskAccessibilityProfileResponse | undefined;
};

/** One facility × mode place profile for the facility×mode dual ladder. */
export type RiskAccessibilityProfileByFacilityModeEntry = {
  facility: FacilityType;
  mode: TravelMode;
  data: RiskAccessibilityProfileResponse | undefined;
};

const PEOPLE_METRIC_KEY = {
  facility_closed: 'ea_people_facility_closed',
  route_disrupted: 'ea_people_route_disrupted',
  isolated: 'ea_people_isolated',
} as const satisfies Record<
  RiskAccessibilityDisruptionType,
  keyof RiskAccessibilityProfileResponse
>;

const TRAVEL_TIME_METRIC_KEY = {
  facility_closed: 'ea_person_min_facility_closed',
  route_disrupted: 'ea_person_min_route_disrupted',
} as const satisfies Record<
  (typeof RISK_ACCESSIBILITY_TRAVEL_TIME_DISRUPTION_IDS)[number],
  keyof RiskAccessibilityProfileResponse
>;

/**
 * One published disruption metric from a place profile.
 * Travel + Isolated is unreachable (atom clamps Isolated → People); returns
 * null rather than inventing a person-minute key.
 */
export function riskAccessibilityProfileMetricValue(
  profile: RiskAccessibilityProfileResponse | null | undefined,
  disruption: RiskAccessibilityDisruptionType,
  measure: RiskAccessibilityMeasure,
): number | null {
  if (profile == null) {
    return null;
  }
  if (measure === 'people') {
    return barMarkValue(profile[PEOPLE_METRIC_KEY[disruption]]?.value);
  }
  if (disruption === 'isolated') {
    return null;
  }
  return barMarkValue(profile[TRAVEL_TIME_METRIC_KEY[disruption]]?.value);
}

/**
 * Axis slots for the people-disruption composition while the profile fetches.
 * Ids are `RiskAccessibilityDisruptionType` map controls.
 */
export const RISK_ACCESSIBILITY_PEOPLE_DISRUPTION_SLOTS: readonly PlaceCompositionSlot[] =
  RISK_ACCESSIBILITY_DISRUPTION_IDS.map((id) => ({
    id,
    axisLabel: riskAccessibilityDisruptionLabel(id),
  }));

/**
 * Axis slots for the population-group composition while profiles fetch.
 * Ids are `DemographicGroup` map controls.
 */
export const RISK_ACCESSIBILITY_GROUP_PENDING_SLOTS: readonly PlaceCompositionSlot[] =
  DEMOGRAPHIC_GROUP_OPTIONS.map((option) => ({
    id: option.value,
    axisLabel: demographicGroupLabel(option.value),
  }));

/**
 * Mutually exclusive people AAL slices (closed / route / isolated).
 * Fixed ladder for detail `BarChart` — omit `profile` for labelled null rows
 * while the place gate is busy. Pass `color` for facility peer fill on the
 * dual-subplot detail chart.
 */
export function buildRiskAccessibilityPeopleDisruptionItems(
  profile?: RiskAccessibilityProfileResponse | null,
  color?: string,
): BarItem[] {
  return RISK_ACCESSIBILITY_DISRUPTION_IDS.map((disruption) => ({
    id: disruption,
    label: riskAccessibilityDisruptionLabel(disruption),
    value: riskAccessibilityProfileMetricValue(profile, disruption, 'people'),
    ...(color != null ? { color } : {}),
  }));
}

/**
 * Travel-time increase for Facility closed vs Route disrupted only.
 * Not a three-way exclusive total (Isolated has no person-min row).
 * Omit `profile` for labelled empty rows while pending. Pass `color` for
 * facility peer fill on the dual-subplot detail chart.
 */
export function buildRiskAccessibilityTravelTimeItems(
  profile?: RiskAccessibilityProfileResponse | null,
  color?: string,
): BarItem[] {
  return RISK_ACCESSIBILITY_TRAVEL_TIME_DISRUPTION_IDS.map((disruption) => ({
    id: disruption,
    label: riskAccessibilityDisruptionLabel(disruption),
    value: riskAccessibilityProfileMetricValue(profile, disruption, 'travel_time_increase'),
    ...(color != null ? { color } : {}),
  }));
}

/**
 * Absolute demographic-group bars for one disruption × measure at session
 * facility × mode. Groups are encodings, not parts of a whole — `share` stays
 * null. Pass `color` (`FACILITY_TYPE_COLOR` for the session facility) so the
 * ladder reads as that facility’s peer at a glance.
 */
export function buildRiskAccessibilityGroupRows(
  byGroup: readonly RiskAccessibilityProfileByGroupEntry[],
  disruption: RiskAccessibilityDisruptionType,
  measure: RiskAccessibilityMeasure,
  color?: string,
): PlaceCompositionRow[] {
  return byGroup.map(({ group, data }) => {
    const label = demographicGroupLabel(group);
    return {
      id: group,
      axisLabel: label,
      tooltipLabel: label,
      value: riskAccessibilityProfileMetricValue(data, disruption, measure),
      share: null,
      ...(color != null ? { color } : {}),
    };
  });
}

/**
 * Travel-mode bars for one facility at fixed disruption × measure.
 * `byMode` is the walking/motorised slice for that facility. Pass `color`
 * (`FACILITY_TYPE_COLOR`) for dual-subplot peer fill.
 */
export function buildRiskAccessibilityFacilityModeItems(
  byMode: readonly Pick<RiskAccessibilityProfileByFacilityModeEntry, 'mode' | 'data'>[],
  disruption: RiskAccessibilityDisruptionType,
  measure: RiskAccessibilityMeasure,
  color?: string,
): BarItem[] {
  return TRAVEL_MODE_OPTIONS.map((option) => {
    const mode = option.id;
    const entry = byMode.find((row) => row.mode === mode);
    return {
      id: mode,
      label: travelModeLabel(mode),
      value: riskAccessibilityProfileMetricValue(entry?.data, disruption, measure),
      ...(color != null ? { color } : {}),
    };
  });
}
