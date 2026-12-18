import type { FloodCardId } from '@/pages/national/adaptation-potential/flood/floodCard';
import type { UrbanisationClass } from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextCopy';
import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type FloodSeriesResponse = {
  regions: NationalAdminRow[];
};

export type FloodUrbanisationClasses = Record<UrbanisationClass, MetricFact>;

/**
 * Thin FLOPROS protection-standard profile.
 * The value is already a return period (years) — there is no RP ladder.
 */
export type FloodProtectionProfileResponse = {
  adm_id: string;
  name: string;
  protection_standard_mode: MetricFact;
};

export type RiverNetworkProfileResponse = {
  adm_id: string;
  name: string;
  urbanisation_class: FloodUrbanisationClasses;
};

export type FloodProfileResponse = FloodProtectionProfileResponse | RiverNetworkProfileResponse;

/** Series dims — urbanisation only for River Network Context. */
export type FloodSeriesDims = {
  urbanisation?: UrbanisationClass;
};

/**
 * Choropleth series path. Metric is fixed on the server per card
 * (``protection_standard_mode`` or ``river_length``).
 */
export function floodSeriesPath(
  card: FloodCardId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  dims: FloodSeriesDims = {},
): string {
  if (card === NATIONAL_LAYER_IDS.existingFloodProtection) {
    return `/metrics/adaptation-potential/${card}/${iso3}/${adminLevel}`;
  }
  if (dims.urbanisation == null) {
    throw new Error('river-network-context series requires urbanisation');
  }
  const query = new URLSearchParams({
    urbanisation_class: dims.urbanisation,
  });
  return `/metrics/adaptation-potential/${card}/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit. River network omits urbanisation
 * (payload has every class). Protection has no class dim.
 */
export function floodProfilePath(card: FloodCardId, iso3: NationalIso3, admId: string): string {
  return `/metrics/adaptation-potential/${card}/${iso3}/profile/${encodeURIComponent(admId)}`;
}

/** Choropleth series for one flood-protection card encoding. */
export function fetchFloodSeries(
  card: FloodCardId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  dims: FloodSeriesDims,
  signal?: AbortSignal,
): Promise<FloodSeriesResponse> {
  return fetchNationalJson<FloodSeriesResponse>(floodSeriesPath(card, iso3, adminLevel, dims), {
    signal,
  });
}

/** Profile for one flood-protection card on one admin unit. */
export function fetchFloodProfile(
  card: FloodCardId,
  iso3: NationalIso3,
  admId: string,
  signal?: AbortSignal,
): Promise<FloodProfileResponse> {
  return fetchNationalJson<FloodProfileResponse>(floodProfilePath(card, iso3, admId), { signal });
}

export function isFloodProtectionProfile(
  profile: FloodProfileResponse,
): profile is FloodProtectionProfileResponse {
  return 'protection_standard_mode' in profile;
}

export function isRiverNetworkProfile(
  profile: FloodProfileResponse,
): profile is RiverNetworkProfileResponse {
  return 'urbanisation_class' in profile;
}
