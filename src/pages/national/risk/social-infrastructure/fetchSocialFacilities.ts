import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type {
  DamageThreshold,
  SocialFacilityMetric,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import type { FacilityType } from '@/pages/national/shared/controls/facilityType';
import type { FloodReturnPeriod } from '@/pages/national/shared/controls/returnPeriod';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type SocialFacilitiesResponse = {
  regions: NationalAdminRow[];
};

/**
 * All three damage thresholds at one return period.
 * JSON keys use ``_plus`` (no ``+``). FE session ids stay ``moderate`` /
 * ``extensive`` / ``complete`` — the API maps those to stored suffixes
 * (``moderate+``, ``extensive+``, ``complete``) when composing
 * ``count_rp{N}_{suffix}``.
 */
export type SocialFacilitiesProfileThresholds = {
  moderate_plus: MetricFact;
  extensive_plus: MetricFact;
  complete: MetricFact;
};

/**
 * Place readout: EAD plus damaged-facility counts at every threshold for one RP.
 * Independent of the map metric toggle.
 */
export type SocialFacilitiesProfileResponse = {
  adm_id: string;
  name: string;
  return_period_years: FloodReturnPeriod;
  ea_damages: MetricFact;
  thresholds: SocialFacilitiesProfileThresholds;
};

/** Every flood year is present; missing facts are null. */
export type SocialFacilitiesCountLadderYears = Record<FloodReturnPeriod, number | null>;

/** Damaged-facility counts at every flood year, one dict per threshold. */
export type SocialFacilitiesCountLadderThresholds = {
  moderate_plus: SocialFacilitiesCountLadderYears;
  extensive_plus: SocialFacilitiesCountLadderYears;
  complete: SocialFacilitiesCountLadderYears;
};

/**
 * Return-period counts at every threshold for one facility type.
 * EAD stays on the profile. The curve picks a threshold without refetching.
 */
export type SocialFacilitiesCountLadderResponse = {
  adm_id: string;
  name: string;
  thresholds: SocialFacilitiesCountLadderThresholds;
};

/**
 * Series path for one facility type and metric mode.
 * Count mode sends public RP + threshold; the server composes the stored
 * ``count_rp…`` metric id. EAD omits those params.
 */
export function socialFacilitiesPath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  infrastructureType: FacilityType,
  metric: SocialFacilityMetric,
  returnPeriodYears: FloodReturnPeriod | null,
  damageThreshold: DamageThreshold | null,
): string {
  const query = new URLSearchParams({
    infrastructure_type: infrastructureType,
    metric,
  });
  if (metric === 'count_rp_threshold') {
    if (returnPeriodYears == null || damageThreshold == null) {
      throw new Error('count_rp_threshold series requires returnPeriodYears and damageThreshold');
    }
    query.set('return_period_years', returnPeriodYears);
    query.set('damage_threshold', damageThreshold);
  }
  return `/metrics/risk/social-facilities/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit.
 * Always EAD plus every threshold at the selected RP (no map ``metric``;
 * no ``damage_threshold`` — the pane shows all three counts).
 */
export function socialFacilitiesProfilePath(
  iso3: NationalIso3,
  admId: string,
  infrastructureType: FacilityType,
  returnPeriodYears: FloodReturnPeriod,
): string {
  const query = new URLSearchParams({
    infrastructure_type: infrastructureType,
    return_period_years: returnPeriodYears,
  });
  return `/metrics/risk/social-facilities/${iso3}/profile/${encodeURIComponent(admId)}?${query}`;
}

/** Choropleth series for one facility type and metric mode. */
export function fetchSocialFacilities(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  infrastructureType: FacilityType,
  metric: SocialFacilityMetric,
  returnPeriodYears: FloodReturnPeriod | null,
  damageThreshold: DamageThreshold | null,
  signal?: AbortSignal,
): Promise<SocialFacilitiesResponse> {
  return fetchNationalJson<SocialFacilitiesResponse>(
    socialFacilitiesPath(
      iso3,
      adminLevel,
      infrastructureType,
      metric,
      returnPeriodYears,
      damageThreshold,
    ),
    { signal },
  );
}

/** Place readout for one facility type on one admin unit. */
export function fetchSocialFacilitiesProfile(
  iso3: NationalIso3,
  admId: string,
  infrastructureType: FacilityType,
  returnPeriodYears: FloodReturnPeriod,
  signal?: AbortSignal,
): Promise<SocialFacilitiesProfileResponse> {
  return fetchNationalJson<SocialFacilitiesProfileResponse>(
    socialFacilitiesProfilePath(iso3, admId, infrastructureType, returnPeriodYears),
    { signal },
  );
}

/**
 * Ladder path for one admin unit and facility type.
 * Country totals: pass uppercase ISO3 as ``admId``.
 */
export function socialFacilitiesCountLadderPath(
  iso3: NationalIso3,
  admId: string,
  infrastructureType: FacilityType,
): string {
  const query = new URLSearchParams({
    infrastructure_type: infrastructureType,
  });
  return `/metrics/risk/social-facilities/${iso3}/ladder/${encodeURIComponent(admId)}?${query}`;
}

/** Damaged-facility counts at every flood year and threshold. */
export function fetchSocialFacilitiesCountLadder(
  iso3: NationalIso3,
  admId: string,
  infrastructureType: FacilityType,
  signal?: AbortSignal,
): Promise<SocialFacilitiesCountLadderResponse> {
  return fetchNationalJson<SocialFacilitiesCountLadderResponse>(
    socialFacilitiesCountLadderPath(iso3, admId, infrastructureType),
    { signal },
  );
}
