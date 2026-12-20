import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { FacilityCard } from '@/pages/national/exposure/facility/facilityCard';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type FacilitiesResponse = {
  regions: NationalAdminRow[];
};

/** Per-100K rates for every demographic group on one place. */
export type FacilitiesProfileRates = Record<DemographicGroup, MetricFact>;

/**
 * Dual facts for the detail pane.
 * Country rows use uppercase ISO3 as ``adm_id`` (e.g. ``KEN``).
 * ``count`` is always total facilities; ``per_100k`` bags every group.
 */
export type FacilitiesProfileResponse = {
  adm_id: string;
  name: string;
  count: MetricFact;
  per_100k: FacilitiesProfileRates;
};

export function facilitiesPath(
  card: FacilityCard,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  metric: FacilityMetric,
  demographicGroup: DemographicGroup,
): string {
  const query = new URLSearchParams({
    metric,
    demographic_group: demographicGroup,
  });
  return `/metrics/exposure/${card}/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit. Country totals: pass uppercase ISO3 as
 * ``admId`` (``profileAdmId``). Pinned units: geography ``adm_id``.
 */
export function facilitiesProfilePath(
  card: FacilityCard,
  iso3: NationalIso3,
  admId: string,
): string {
  return `/metrics/exposure/${card}/${iso3}/profile/${encodeURIComponent(admId)}`;
}

/** Choropleth series for one facility card × metric × group. */
export function fetchFacilities(
  card: FacilityCard,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  metric: FacilityMetric,
  demographicGroup: DemographicGroup,
  signal?: AbortSignal,
): Promise<FacilitiesResponse> {
  return fetchNationalJson<FacilitiesResponse>(
    facilitiesPath(card, iso3, adminLevel, metric, demographicGroup),
    { signal },
  );
}

/** Count + all per_100k rates for one facility card on one ``adm_id``. */
export function fetchFacilitiesProfile(
  card: FacilityCard,
  iso3: NationalIso3,
  admId: string,
  signal?: AbortSignal,
): Promise<FacilitiesProfileResponse> {
  return fetchNationalJson<FacilitiesProfileResponse>(facilitiesProfilePath(card, iso3, admId), {
    signal,
  });
}
