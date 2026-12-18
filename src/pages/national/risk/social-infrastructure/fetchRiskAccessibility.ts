import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type {
  RiskAccessibilityDisruptionType,
  RiskAccessibilityMeasure,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import type { FacilityType } from '@/pages/national/shared/controls/facilityType';
import type { TravelMode } from '@/pages/national/shared/controls/travelMode';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type RiskAccessibilityResponse = {
  regions: NationalAdminRow[];
};

/**
 * Place readout: all five published disruption metrics.
 * Independent of the map disruption/measure toggles. Isolated has no
 * person-minute fact in the published package.
 */
export type RiskAccessibilityProfileResponse = {
  adm_id: string;
  name: string;
  ea_people_facility_closed: MetricFact;
  ea_people_route_disrupted: MetricFact;
  ea_people_isolated: MetricFact;
  ea_person_min_facility_closed: MetricFact;
  ea_person_min_route_disrupted: MetricFact;
};

/**
 * Series path for one facility, mode, group, disruption, and measure.
 * The server composes the stored CSV metric id.
 */
export function riskAccessibilityPath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  infrastructureType: FacilityType,
  mode: TravelMode,
  demographicGroup: DemographicGroup,
  disruptionType: RiskAccessibilityDisruptionType,
  measure: RiskAccessibilityMeasure,
): string {
  const query = new URLSearchParams({
    infrastructure_type: infrastructureType,
    mode,
    demographic_group: demographicGroup,
    disruption_type: disruptionType,
    measure,
  });
  return `/metrics/risk/social-accessibility/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit.
 * Always every published disruption metric (no map disruption/measure).
 */
export function riskAccessibilityProfilePath(
  iso3: NationalIso3,
  admId: string,
  infrastructureType: FacilityType,
  mode: TravelMode,
  demographicGroup: DemographicGroup,
): string {
  const query = new URLSearchParams({
    infrastructure_type: infrastructureType,
    mode,
    demographic_group: demographicGroup,
  });
  return `/metrics/risk/social-accessibility/${iso3}/profile/${encodeURIComponent(admId)}?${query}`;
}

/** Choropleth series for one facility, mode, group, disruption, and measure. */
export function fetchRiskAccessibility(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  infrastructureType: FacilityType,
  mode: TravelMode,
  demographicGroup: DemographicGroup,
  disruptionType: RiskAccessibilityDisruptionType,
  measure: RiskAccessibilityMeasure,
  signal?: AbortSignal,
): Promise<RiskAccessibilityResponse> {
  return fetchNationalJson<RiskAccessibilityResponse>(
    riskAccessibilityPath(
      iso3,
      adminLevel,
      infrastructureType,
      mode,
      demographicGroup,
      disruptionType,
      measure,
    ),
    { signal },
  );
}

/** Place readout for one facility, mode, and group on one admin unit. */
export function fetchRiskAccessibilityProfile(
  iso3: NationalIso3,
  admId: string,
  infrastructureType: FacilityType,
  mode: TravelMode,
  demographicGroup: DemographicGroup,
  signal?: AbortSignal,
): Promise<RiskAccessibilityProfileResponse> {
  return fetchNationalJson<RiskAccessibilityProfileResponse>(
    riskAccessibilityProfilePath(iso3, admId, infrastructureType, mode, demographicGroup),
    { signal },
  );
}
