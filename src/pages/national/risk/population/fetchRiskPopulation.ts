import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type {
  PopulationLayer,
  PopulationRiskMetric,
} from '@/pages/national/risk/population/riskPopulationCopy';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import { FLOOD_RETURN_PERIOD_YEARS } from '@/pages/national/shared/controls/returnPeriod';
import type { WealthGroup } from '@/pages/national/shared/controls/wealthGroups';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type RiskPopulationGroup = WealthGroup | DemographicGroup;

export type RiskPopulationResponse = {
  regions: NationalAdminRow[];
};

/** Every demographic group at one risk metric. Missing values are null. */
export type RiskPopulationDemographicGroups = Record<DemographicGroup, MetricFact>;

/**
 * Every wealth group at one risk metric. Missing values are null.
 * `bottom_40` overlaps q1 and q2. There is no top-40 fact.
 */
export type RiskPopulationWealthGroups = Record<WealthGroup, MetricFact>;

export type RiskPopulationDemographicProfile = {
  adm_id: string;
  name: string;
  groups: RiskPopulationDemographicGroups;
};

export type RiskPopulationWealthProfile = {
  adm_id: string;
  name: string;
  groups: RiskPopulationWealthGroups;
};

export type RiskPopulationProfile = RiskPopulationDemographicProfile | RiskPopulationWealthProfile;

/** All seven flood years. Missing facts are null. No average-annual point. */
export type RiskPopulationLadderReturnPeriods = Record<
  (typeof FLOOD_RETURN_PERIOD_YEARS)[number],
  number | null
>;

/**
 * One group's return-period ladder. Country rows use uppercase ISO3 as
 * `adm_id`. The selected return period is not on this path.
 */
export type RiskPopulationLadderResponse = {
  adm_id: string;
  name: string;
  return_periods: RiskPopulationLadderReturnPeriods;
};

/** Series path for one layer, group, and risk metric. */
export function riskPopulationPath(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  layer: PopulationLayer,
  group: RiskPopulationGroup,
  metric: PopulationRiskMetric,
): string {
  const query = new URLSearchParams({
    population_layer: layer,
    population_group: group,
    risk_metric: metric,
  });
  return `/metrics/risk/population/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit at one layer and risk metric.
 * Country totals: pass uppercase ISO3 as `admId`. The group dropdown is not
 * on this path — the payload has every group for the layer.
 */
export function riskPopulationProfilePath(
  iso3: NationalIso3,
  admId: string,
  layer: PopulationLayer,
  metric: PopulationRiskMetric,
): string {
  const query = new URLSearchParams({
    population_layer: layer,
    risk_metric: metric,
  });
  return `/metrics/risk/population/${iso3}/profile/${encodeURIComponent(admId)}?${query}`;
}

/**
 * Ladder path for one group. Country totals: uppercase ISO3 as `admId`.
 * Average annual exposure is not on this path.
 */
export function riskPopulationLadderPath(
  iso3: NationalIso3,
  admId: string,
  layer: PopulationLayer,
  group: RiskPopulationGroup,
): string {
  const query = new URLSearchParams({
    population_layer: layer,
    population_group: group,
  });
  return `/metrics/risk/population/${iso3}/ladder/${encodeURIComponent(admId)}?${query}`;
}

/** Choropleth series for one layer, group, and risk metric. */
export function fetchRiskPopulation(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  layer: PopulationLayer,
  group: RiskPopulationGroup,
  metric: PopulationRiskMetric,
  signal?: AbortSignal,
): Promise<RiskPopulationResponse> {
  return fetchNationalJson<RiskPopulationResponse>(
    riskPopulationPath(iso3, adminLevel, layer, group, metric),
    { signal },
  );
}

/** Every group for the layer at one risk metric. The caller knows which bag. */
export function fetchRiskPopulationProfile(
  iso3: NationalIso3,
  admId: string,
  layer: PopulationLayer,
  metric: PopulationRiskMetric,
  signal?: AbortSignal,
): Promise<RiskPopulationProfile> {
  return fetchNationalJson<RiskPopulationProfile>(
    riskPopulationProfilePath(iso3, admId, layer, metric),
    { signal },
  );
}

/** All seven flood return periods for one group. */
export function fetchRiskPopulationLadder(
  iso3: NationalIso3,
  admId: string,
  layer: PopulationLayer,
  group: RiskPopulationGroup,
  signal?: AbortSignal,
): Promise<RiskPopulationLadderResponse> {
  return fetchNationalJson<RiskPopulationLadderResponse>(
    riskPopulationLadderPath(iso3, admId, layer, group),
    { signal },
  );
}
