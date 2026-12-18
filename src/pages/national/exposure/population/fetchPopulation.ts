import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { AbsolutePercentageMode } from '@/pages/national/shared/controls/absolutePercentage';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

/**
 * Total is always a count. A share of itself is 100% in every unit, so
 * Percentage is ignored until the group is a subset.
 */
export function populationQueryDisplayMode(
  group: DemographicGroup,
  displayMode: AbsolutePercentageMode,
): AbsolutePercentageMode {
  return group === 'total' ? 'absolute' : displayMode;
}

export type PopulationResponse = {
  regions: NationalAdminRow[];
};

/** Absolute headcounts for every demographic group. Missing values are null. */
export type PopulationProfileGroups = Record<DemographicGroup, MetricFact>;

/**
 * One unit's absolute demographic profile (detail pane).
 * Country rows use uppercase ISO3 as ``adm_id`` (e.g. ``KEN``).
 */
export type PopulationProfileResponse = {
  adm_id: string;
  name: string;
  groups: PopulationProfileGroups;
};

export function populationPath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  demographicGroup: DemographicGroup,
  displayMode: AbsolutePercentageMode,
): string {
  const query = new URLSearchParams({
    demographic_group: demographicGroup,
    display_mode: displayMode,
  });
  return `/metrics/exposure/population/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit. Country totals: pass uppercase ISO3 as
 * ``admId`` (``profileAdmId``). Pinned units: geography ``adm_id``.
 */
export function populationProfilePath(iso3: NationalIso3, admId: string): string {
  return `/metrics/exposure/population/${iso3}/profile/${encodeURIComponent(admId)}`;
}

export function fetchPopulation(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  demographicGroup: DemographicGroup,
  displayMode: AbsolutePercentageMode,
  signal?: AbortSignal,
): Promise<PopulationResponse> {
  return fetchNationalJson<PopulationResponse>(
    populationPath(iso3, adminLevel, demographicGroup, displayMode),
    { signal },
  );
}

/** Absolute counts for every demographic group on one ``adm_id``. */
export function fetchPopulationProfile(
  iso3: NationalIso3,
  admId: string,
  signal?: AbortSignal,
): Promise<PopulationProfileResponse> {
  return fetchNationalJson<PopulationProfileResponse>(populationProfilePath(iso3, admId), {
    signal,
  });
}
