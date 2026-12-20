import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type {
  InfrastructureType,
  NetworkHazard,
} from '@/pages/national/risk/infrastructure-network/infrastructureType';
import type { RoadClass } from '@/pages/national/shared/controls/roadClass';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type DirectDamageResponse = {
  regions: NationalAdminRow[];
};

/** Every road-class key. Rail and power only populate ``all``. */
export type DirectDamageProfileClasses = Record<RoadClass, MetricFact>;

/**
 * One unit's direct-damage profile for one hazard and infrastructure type.
 * Country rows use uppercase ISO3 as `adm_id`. The road-class dropdown is
 * not on this path — the payload has every class key.
 */
export type DirectDamageProfileResponse = {
  adm_id: string;
  name: string;
  classes: DirectDamageProfileClasses;
};

/**
 * Series path for one hazard, infrastructure type, and asset class.
 * Model and epoch are fixed on the server from the hazard.
 */
export function directDamagePath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  hazard: NetworkHazard,
  infrastructureType: InfrastructureType,
  assetClass: RoadClass,
): string {
  const query = new URLSearchParams({
    hazard,
    infrastructure_type: infrastructureType,
    asset_class: assetClass,
  });
  return `/metrics/risk/direct-damage/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit. Country totals: pass uppercase ISO3 as
 * `admId`. Returns every road-class key; non-road infra only fills ``all``.
 */
export function directDamageProfilePath(
  iso3: NationalIso3,
  admId: string,
  hazard: NetworkHazard,
  infrastructureType: InfrastructureType,
): string {
  const query = new URLSearchParams({
    hazard,
    infrastructure_type: infrastructureType,
  });
  return `/metrics/risk/direct-damage/${iso3}/profile/${encodeURIComponent(admId)}?${query}`;
}

/** Choropleth series for one hazard, infrastructure type, and asset class. */
export function fetchDirectDamage(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  hazard: NetworkHazard,
  infrastructureType: InfrastructureType,
  assetClass: RoadClass,
  signal?: AbortSignal,
): Promise<DirectDamageResponse> {
  return fetchNationalJson<DirectDamageResponse>(
    directDamagePath(iso3, adminLevel, hazard, infrastructureType, assetClass),
    { signal },
  );
}

/** Every asset class on one admin unit for one hazard and infrastructure type. */
export function fetchDirectDamageProfile(
  iso3: NationalIso3,
  admId: string,
  hazard: NetworkHazard,
  infrastructureType: InfrastructureType,
  signal?: AbortSignal,
): Promise<DirectDamageProfileResponse> {
  return fetchNationalJson<DirectDamageProfileResponse>(
    directDamageProfilePath(iso3, admId, hazard, infrastructureType),
    { signal },
  );
}
