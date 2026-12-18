import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { RoadClass } from '@/pages/national/shared/controls/roadClass';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type RoadsResponse = {
  regions: NationalAdminRow[];
};

/** Absolute km for every road class. Missing values are null. */
export type RoadsProfileClasses = Record<RoadClass, MetricFact>;

/**
 * One unit's road-length profile (detail pane).
 * Country rows use uppercase ISO3 as ``adm_id`` (e.g. ``KEN``).
 */
export type RoadsProfileResponse = {
  adm_id: string;
  name: string;
  classes: RoadsProfileClasses;
};

export function roadsPath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  roadClass: RoadClass,
): string {
  const query = new URLSearchParams({ road_class: roadClass });
  return `/metrics/exposure/roads/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit. Country totals: pass uppercase ISO3 as
 * ``admId`` (``profileAdmId``). Pinned units: geography ``adm_id``.
 */
export function roadsProfilePath(iso3: NationalIso3, admId: string): string {
  return `/metrics/exposure/roads/${iso3}/profile/${encodeURIComponent(admId)}`;
}

export function fetchRoads(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  roadClass: RoadClass,
  signal?: AbortSignal,
): Promise<RoadsResponse> {
  return fetchNationalJson<RoadsResponse>(roadsPath(iso3, adminLevel, roadClass), { signal });
}

/** Absolute km for every road class on one ``adm_id``. */
export function fetchRoadsProfile(
  iso3: NationalIso3,
  admId: string,
  signal?: AbortSignal,
): Promise<RoadsProfileResponse> {
  return fetchNationalJson<RoadsProfileResponse>(roadsProfilePath(iso3, admId), { signal });
}
