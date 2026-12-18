import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { AbsolutePercentageMode } from '@/pages/national/shared/controls/absolutePercentage';
import type { CapitalStockSector } from '@/pages/national/shared/controls/capitalStockSectors';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

/**
 * Total is always USD. A share of itself is 100% in every unit, so
 * Percentage is ignored until the sector is a subset.
 */
export function capitalStockQueryDisplayMode(
  sector: CapitalStockSector,
  displayMode: AbsolutePercentageMode,
): AbsolutePercentageMode {
  return sector === 'total' ? 'absolute' : displayMode;
}

export type CapitalStockResponse = {
  regions: NationalAdminRow[];
};

/** Absolute USD for every sector. Missing values are null. */
export type CapitalStockProfileSectors = Record<CapitalStockSector, MetricFact>;

/**
 * One unit's absolute capital stock profile (detail pane).
 * Country rows use uppercase ISO3 as ``adm_id`` (e.g. ``KEN``).
 */
export type CapitalStockProfileResponse = {
  adm_id: string;
  name: string;
  sectors: CapitalStockProfileSectors;
};

export function capitalStockPath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  sector: CapitalStockSector,
): string {
  const query = new URLSearchParams({ sector });
  return `/metrics/exposure/capital-stock/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit. Country totals: pass uppercase ISO3 as
 * ``admId`` (``profileAdmId``). Pinned units: geography ``adm_id``.
 */
export function capitalStockProfilePath(iso3: NationalIso3, admId: string): string {
  return `/metrics/exposure/capital-stock/${iso3}/profile/${encodeURIComponent(admId)}`;
}

export function fetchCapitalStock(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  sector: CapitalStockSector,
  signal?: AbortSignal,
): Promise<CapitalStockResponse> {
  return fetchNationalJson<CapitalStockResponse>(capitalStockPath(iso3, adminLevel, sector), {
    signal,
  });
}

/** Absolute USD for every sector on one ``adm_id``. */
export function fetchCapitalStockProfile(
  iso3: NationalIso3,
  admId: string,
  signal?: AbortSignal,
): Promise<CapitalStockProfileResponse> {
  return fetchNationalJson<CapitalStockProfileResponse>(capitalStockProfilePath(iso3, admId), {
    signal,
  });
}
