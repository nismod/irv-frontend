import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { CapitalStockRiskMetric } from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import type { CapitalStockSector } from '@/pages/national/shared/controls/capitalStockSectors';
import { FLOOD_RETURN_PERIOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type RiskCapitalStockResponse = {
  regions: NationalAdminRow[];
};

/** Every sector at one risk metric. Missing values are null. */
export type RiskCapitalStockProfileSectors = Record<CapitalStockSector, MetricFact>;

/**
 * One unit's capital-stock profile at one risk metric.
 * Country rows use uppercase ISO3 as `adm_id`. The sector dropdown is not
 * on this path — the payload has every sector.
 */
export type RiskCapitalStockProfileResponse = {
  adm_id: string;
  name: string;
  sectors: RiskCapitalStockProfileSectors;
};

/** All seven flood years. Missing facts are null. No average-annual point. */
export type RiskCapitalStockLadderReturnPeriods = Record<
  (typeof FLOOD_RETURN_PERIOD_YEARS)[number],
  number | null
>;

/**
 * One sector's return-period ladder. Country rows use uppercase ISO3 as
 * `adm_id`. The selected return period is not on this path.
 */
export type RiskCapitalStockLadderResponse = {
  adm_id: string;
  name: string;
  return_periods: RiskCapitalStockLadderReturnPeriods;
};

/** Series path for one sector and risk metric. */
export function riskCapitalStockPath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  sector: CapitalStockSector,
  metric: CapitalStockRiskMetric,
): string {
  const query = new URLSearchParams({
    sector,
    risk_metric: metric,
  });
  return `/metrics/risk/capital-stock/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit at one risk metric.
 * Country totals: pass uppercase ISO3 as `admId`.
 */
export function riskCapitalStockProfilePath(
  iso3: NationalIso3,
  admId: string,
  metric: CapitalStockRiskMetric,
): string {
  const query = new URLSearchParams({ risk_metric: metric });
  return `/metrics/risk/capital-stock/${iso3}/profile/${encodeURIComponent(admId)}?${query}`;
}

/**
 * Ladder path for one sector. Country totals: uppercase ISO3 as `admId`.
 * Average annual loss is not on this path.
 */
export function riskCapitalStockLadderPath(
  iso3: NationalIso3,
  admId: string,
  sector: CapitalStockSector,
): string {
  const query = new URLSearchParams({ sector });
  return `/metrics/risk/capital-stock/${iso3}/ladder/${encodeURIComponent(admId)}?${query}`;
}

/** Choropleth series for one sector and risk metric. */
export function fetchRiskCapitalStock(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  sector: CapitalStockSector,
  metric: CapitalStockRiskMetric,
  signal?: AbortSignal,
): Promise<RiskCapitalStockResponse> {
  return fetchNationalJson<RiskCapitalStockResponse>(
    riskCapitalStockPath(iso3, adminLevel, sector, metric),
    { signal },
  );
}

/** Every sector at one risk metric. */
export function fetchRiskCapitalStockProfile(
  iso3: NationalIso3,
  admId: string,
  metric: CapitalStockRiskMetric,
  signal?: AbortSignal,
): Promise<RiskCapitalStockProfileResponse> {
  return fetchNationalJson<RiskCapitalStockProfileResponse>(
    riskCapitalStockProfilePath(iso3, admId, metric),
    { signal },
  );
}

/** All seven flood return periods for one sector. */
export function fetchRiskCapitalStockLadder(
  iso3: NationalIso3,
  admId: string,
  sector: CapitalStockSector,
  signal?: AbortSignal,
): Promise<RiskCapitalStockLadderResponse> {
  return fetchNationalJson<RiskCapitalStockLadderResponse>(
    riskCapitalStockLadderPath(iso3, admId, sector),
    { signal },
  );
}
