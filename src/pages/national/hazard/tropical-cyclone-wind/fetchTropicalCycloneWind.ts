import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type {
  WindBand,
  WindDisplayMode,
  WindReturnPeriod,
  WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { WIND_RETURN_PERIOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type TropicalCycloneWindResponse = {
  regions: NationalAdminRow[];
};

/** Absolute facts for every wind return period. Missing facts are null. */
export type TropicalCycloneWindLadderReturnPeriods = Record<
  (typeof WIND_RETURN_PERIOD_YEARS)[number],
  number | null
>;

/**
 * One unit's return-period ladder for one threshold × display mode.
 * Country rows use uppercase ISO3 as ``adm_id`` (e.g. ``KEN``).
 */
export type TropicalCycloneWindLadderResponse = {
  adm_id: string;
  name: string;
  return_periods: TropicalCycloneWindLadderReturnPeriods;
};

/** All wind thresholds at one RP × display mode. Missing values are null. */
export type TropicalCycloneWindProfileThresholds = Record<WindThreshold, MetricFact>;

/**
 * Exclusive storm-category mix at one RP × display mode.
 * Not selectable — the map stays on nested `*plus` thresholds.
 */
export type TropicalCycloneWindProfileBands = Record<WindBand, MetricFact>;

/**
 * One unit's wind profile (detail pane) — nested thresholds and exclusive
 * bands at one RP × mode. Country rows use uppercase ISO3 as ``adm_id``.
 */
export type TropicalCycloneWindProfileResponse = {
  adm_id: string;
  name: string;
  return_period_years: WindReturnPeriod;
  display_mode: WindDisplayMode;
  thresholds: TropicalCycloneWindProfileThresholds;
  bands: TropicalCycloneWindProfileBands;
};

/** Series path for one country, grain, RP, threshold, and display mode. */
export function tropicalCycloneWindPath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  returnPeriodYears: WindReturnPeriod,
  windThreshold: WindThreshold,
  displayMode: WindDisplayMode,
): string {
  const query = new URLSearchParams({
    return_period_years: returnPeriodYears,
    wind_threshold: windThreshold,
    display_mode: displayMode,
  });
  return `/metrics/hazard/tropical-cyclone-wind/${iso3}/${adminLevel}?${query}`;
}

/**
 * Ladder path for one admin unit. Country totals: pass uppercase ISO3 as
 * ``admId`` (``profileAdmId``). Pinned units: geography ``adm_id``.
 */
export function tropicalCycloneWindLadderPath(
  iso3: NationalIso3,
  admId: string,
  windThreshold: WindThreshold,
  displayMode: WindDisplayMode,
): string {
  const query = new URLSearchParams({
    wind_threshold: windThreshold,
    display_mode: displayMode,
  });
  return `/metrics/hazard/tropical-cyclone-wind/${iso3}/ladder/${encodeURIComponent(admId)}?${query}`;
}

/**
 * Profile path for one admin unit at one RP × mode. Country totals: uppercase
 * ISO3 as ``admId``. Pinned units: geography ``adm_id``.
 */
export function tropicalCycloneWindProfilePath(
  iso3: NationalIso3,
  admId: string,
  returnPeriodYears: WindReturnPeriod,
  displayMode: WindDisplayMode,
): string {
  const query = new URLSearchParams({
    return_period_years: returnPeriodYears,
    display_mode: displayMode,
  });
  return `/metrics/hazard/tropical-cyclone-wind/${iso3}/profile/${encodeURIComponent(admId)}?${query}`;
}

/** Choropleth series for one RP × threshold × mode. */
export function fetchTropicalCycloneWind(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  returnPeriodYears: WindReturnPeriod,
  windThreshold: WindThreshold,
  displayMode: WindDisplayMode,
  signal?: AbortSignal,
): Promise<TropicalCycloneWindResponse> {
  return fetchNationalJson<TropicalCycloneWindResponse>(
    tropicalCycloneWindPath(iso3, adminLevel, returnPeriodYears, windThreshold, displayMode),
    { signal },
  );
}

/** All wind return periods for one threshold × mode on one ``adm_id``. */
export function fetchTropicalCycloneWindLadder(
  iso3: NationalIso3,
  admId: string,
  windThreshold: WindThreshold,
  displayMode: WindDisplayMode,
  signal?: AbortSignal,
): Promise<TropicalCycloneWindLadderResponse> {
  return fetchNationalJson<TropicalCycloneWindLadderResponse>(
    tropicalCycloneWindLadderPath(iso3, admId, windThreshold, displayMode),
    { signal },
  );
}

/** All thresholds at one return period × mode on one ``adm_id``. */
export function fetchTropicalCycloneWindProfile(
  iso3: NationalIso3,
  admId: string,
  returnPeriodYears: WindReturnPeriod,
  displayMode: WindDisplayMode,
  signal?: AbortSignal,
): Promise<TropicalCycloneWindProfileResponse> {
  return fetchNationalJson<TropicalCycloneWindProfileResponse>(
    tropicalCycloneWindProfilePath(iso3, admId, returnPeriodYears, displayMode),
    { signal },
  );
}
