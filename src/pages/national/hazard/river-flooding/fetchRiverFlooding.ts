import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type {
  RiverFloodMetric,
  RiverFloodReturnPeriod,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { FLOOD_RETURN_PERIOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type RiverFloodingResponse = {
  regions: NationalAdminRow[];
};

/** Absolute metric facts for every flood return period. Missing facts are null. */
export type RiverFloodingLadderReturnPeriods = Record<
  (typeof FLOOD_RETURN_PERIOD_YEARS)[number],
  number | null
>;

/**
 * One unit's return-period ladder for a single metric (detail pane).
 * Country rows use uppercase ISO3 as ``adm_id`` (e.g. ``KEN``).
 */
export type RiverFloodingLadderResponse = {
  adm_id: string;
  name: string;
  return_periods: RiverFloodingLadderReturnPeriods;
};

/** All hazard metrics at one return period. Missing values are null. */
export type RiverFloodingProfileMetrics = Record<RiverFloodMetric, MetricFact>;

/**
 * One unit's river-flood profile (detail pane) — all metrics at one RP.
 * Country rows use uppercase ISO3 as ``adm_id`` (e.g. ``KEN``).
 */
export type RiverFloodingProfileResponse = {
  adm_id: string;
  name: string;
  return_period_years: RiverFloodReturnPeriod;
  metrics: RiverFloodingProfileMetrics;
};

/** Series path for one country, grain, return period, and metric. */
export function riverFloodingPath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  returnPeriodYears: RiverFloodReturnPeriod,
  metric: RiverFloodMetric,
): string {
  const query = new URLSearchParams({
    return_period_years: returnPeriodYears,
    metric,
  });
  return `/metrics/hazard/river-flooding/${iso3}/${adminLevel}?${query}`;
}

/**
 * Ladder path for one admin unit. Country totals: pass uppercase ISO3 as
 * ``admId`` (``profileAdmId``). Pinned units: geography ``adm_id``.
 */
export function riverFloodingLadderPath(
  iso3: NationalIso3,
  admId: string,
  metric: RiverFloodMetric,
): string {
  const query = new URLSearchParams({ metric });
  return `/metrics/hazard/river-flooding/${iso3}/ladder/${encodeURIComponent(admId)}?${query}`;
}

/**
 * Profile path for one admin unit at one RP. Country totals: uppercase ISO3
 * as ``admId``. Pinned units: geography ``adm_id``.
 */
export function riverFloodingProfilePath(
  iso3: NationalIso3,
  admId: string,
  returnPeriodYears: RiverFloodReturnPeriod,
): string {
  const query = new URLSearchParams({
    return_period_years: returnPeriodYears,
  });
  return `/metrics/hazard/river-flooding/${iso3}/profile/${encodeURIComponent(admId)}?${query}`;
}

/** Choropleth series for one RP × metric. */
export function fetchRiverFlooding(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  returnPeriodYears: RiverFloodReturnPeriod,
  metric: RiverFloodMetric,
  signal?: AbortSignal,
): Promise<RiverFloodingResponse> {
  return fetchNationalJson<RiverFloodingResponse>(
    riverFloodingPath(iso3, adminLevel, returnPeriodYears, metric),
    { signal },
  );
}

/** All flood return periods for one metric on one ``adm_id``. */
export function fetchRiverFloodingLadder(
  iso3: NationalIso3,
  admId: string,
  metric: RiverFloodMetric,
  signal?: AbortSignal,
): Promise<RiverFloodingLadderResponse> {
  return fetchNationalJson<RiverFloodingLadderResponse>(
    riverFloodingLadderPath(iso3, admId, metric),
    { signal },
  );
}

/** All metrics at one return period on one ``adm_id``. */
export function fetchRiverFloodingProfile(
  iso3: NationalIso3,
  admId: string,
  returnPeriodYears: RiverFloodReturnPeriod,
  signal?: AbortSignal,
): Promise<RiverFloodingProfileResponse> {
  return fetchNationalJson<RiverFloodingProfileResponse>(
    riverFloodingProfilePath(iso3, admId, returnPeriodYears),
    { signal },
  );
}
