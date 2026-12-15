import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import {
  assembleFacilitiesProfileRates,
  isFacilitiesRatesBag,
  type FacilitiesProfileWire,
} from '@/pages/national/exposure/facility/assembleFacilitiesProfileRates';
import type { FacilityCard } from '@/pages/national/exposure/facility/facilityCard';
import { FACILITY_RATE_GROUPS } from '@/pages/national/exposure/facility/facilityCopy';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import type { NationalAdminLevel } from '@/pages/national/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/nationalIso3';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import { metricFactFromWire, type MetricFact } from '@/pages/national/shared/series/metricFact';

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
 * Domain type is always a rates bag; the wire may be one fact per
 * ``demographic_group`` until assembled in ``fetchFacilitiesProfile``.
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

/**
 * Count + all per_100k rates for one facility card on one ``adm_id``.
 * Passes through a demographic bag; otherwise fans out group profile GETs.
 */
export async function fetchFacilitiesProfile(
  card: FacilityCard,
  iso3: NationalIso3,
  admId: string,
  signal?: AbortSignal,
): Promise<FacilitiesProfileResponse> {
  const path = facilitiesProfilePath(card, iso3, admId);
  const wire = await fetchNationalJson<FacilitiesProfileWire>(path, { signal });
  const per_100k = isFacilitiesRatesBag(wire.per_100k)
    ? (Object.fromEntries(
        FACILITY_RATE_GROUPS.map((group) => [group, metricFactFromWire(wire.per_100k[group])]),
      ) as FacilitiesProfileRates)
    : await assembleFacilitiesProfileRates(path, signal);

  return {
    adm_id: wire.adm_id,
    name: wire.name,
    count: metricFactFromWire(wire.count),
    per_100k,
  };
}
