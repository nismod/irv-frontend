import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { NetworkCard } from '@/pages/national/exposure/network/networkCard';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type NetworkResponse = {
  regions: NationalAdminRow[];
};

/**
 * One unit's network length (detail pane).
 * Country rows use uppercase ISO3 as ``adm_id`` (e.g. ``KEN``).
 * Singular ``length`` — rail/power have no class bag.
 */
export type NetworkProfileResponse = {
  adm_id: string;
  name: string;
  length: MetricFact;
};

export function networkPath(
  card: NetworkCard,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
): string {
  return `/metrics/exposure/${card}/${iso3}/${adminLevel}`;
}

/**
 * Profile path for one admin unit. Country totals: pass uppercase ISO3 as
 * ``admId`` (``profileAdmId``). Pinned units: geography ``adm_id``.
 */
export function networkProfilePath(card: NetworkCard, iso3: NationalIso3, admId: string): string {
  return `/metrics/exposure/${card}/${iso3}/profile/${encodeURIComponent(admId)}`;
}

/** Choropleth series for one network card (rail or power). */
export function fetchNetwork(
  card: NetworkCard,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  signal?: AbortSignal,
): Promise<NetworkResponse> {
  return fetchNationalJson<NetworkResponse>(networkPath(card, iso3, adminLevel), { signal });
}

/** Absolute km for one network card on one ``adm_id``. */
export function fetchNetworkProfile(
  card: NetworkCard,
  iso3: NationalIso3,
  admId: string,
  signal?: AbortSignal,
): Promise<NetworkProfileResponse> {
  return fetchNationalJson<NetworkProfileResponse>(networkProfilePath(card, iso3, admId), {
    signal,
  });
}
