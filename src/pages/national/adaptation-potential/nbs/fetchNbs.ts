import type { AdaptationMetric } from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import type { ImplementationApproach } from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import type { ShorelineCondition } from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import type { LandUse } from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';
import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type NbsSeriesResponse = {
  regions: NationalAdminRow[];
};

export type NbsLandUseClasses = Record<LandUse, MetricFact>;
export type NbsShorelineClasses = Record<ShorelineCondition, MetricFact>;

/**
 * Quantities for one class, or the whole catchment.
 * Cost is both planting approaches. The other three measures have no approach.
 */
export type NbsScoreboard = {
  opportunity_area: MetricFact;
  natural_regeneration: MetricFact;
  native_planting: MetricFact;
  biodiversity_benefit: MetricFact;
  carbon_benefit: MetricFact;
};

/** Slope profile. `land_use` scopes the scoreboard. `classes` is the chart. */
export type NbsLandUseProfileResponse = {
  adm_id: string;
  name: string;
  land_use: LandUse;
  scoreboard: NbsScoreboard;
  classes: NbsLandUseClasses;
};

/** Mangroves profile. `shoreline_condition` scopes the scoreboard. */
export type NbsShorelineProfileResponse = {
  adm_id: string;
  name: string;
  shoreline_condition: ShorelineCondition;
  scoreboard: NbsScoreboard;
  classes: NbsShorelineClasses;
};

/** Catchment profile. Scoreboard only — there is no class chart. */
export type NbsCatchmentProfileResponse = {
  adm_id: string;
  name: string;
  scoreboard: NbsScoreboard;
};

export type NbsProfileResponse =
  NbsLandUseProfileResponse | NbsShorelineProfileResponse | NbsCatchmentProfileResponse;

/** Series dims shared by Slope / Mangroves / Catchment (approach only for cost). */
export type NbsSeriesDims = {
  metric: AdaptationMetric;
  /**
   * Cost only. Omit for every other metric — the API stores blank ``""`` and
   * 422s when a non-cost request sends an approach.
   */
  approach?: ImplementationApproach;
  landUse?: LandUse;
  shoreline?: ShorelineCondition;
};

/**
 * Choropleth series path for one NBS encoding.
 * Non-cost metrics omit ``implementation_approach`` (server blank). Cost
 * requires ``natural_regeneration`` or ``native_planting``.
 */
export function nbsSeriesPath(
  card: NbsCardId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  dims: NbsSeriesDims,
): string {
  const query = new URLSearchParams({ metric: dims.metric });
  if (dims.landUse != null) {
    query.set('land_use', dims.landUse);
  }
  if (dims.shoreline != null) {
    query.set('shoreline_condition', dims.shoreline);
  }
  if (dims.metric === 'implementation_cost') {
    if (dims.approach == null) {
      throw new Error('implementation_cost series requires approach');
    }
    query.set('implementation_approach', dims.approach);
  }
  return `/metrics/adaptation-potential/${card}/${iso3}/${adminLevel}?${query}`;
}

/**
 * Profile path for one admin unit.
 * Catchment is the scoreboard only — no class, metric, or approach query.
 * Slope and Mangroves send the class that scopes the scoreboard, the measure
 * whose class breakdown feeds the chart, and the approach when that measure
 * is cost.
 */
export function nbsProfilePath(
  card: NbsCardId,
  iso3: NationalIso3,
  admId: string,
  dims: NbsSeriesDims,
): string {
  const path = `/metrics/adaptation-potential/${card}/${iso3}/profile/${encodeURIComponent(admId)}`;
  if (card === NATIONAL_LAYER_IDS.riverCatchmentRestoration) {
    return path;
  }
  const query = new URLSearchParams({ metric: dims.metric });
  if (dims.landUse != null) {
    query.set('land_use', dims.landUse);
  }
  if (dims.shoreline != null) {
    query.set('shoreline_condition', dims.shoreline);
  }
  if (dims.metric === 'implementation_cost') {
    if (dims.approach == null) {
      throw new Error('implementation_cost profile requires approach');
    }
    query.set('implementation_approach', dims.approach);
  }
  return `${path}?${query}`;
}

/** Choropleth series for one NBS card encoding. */
export function fetchNbsSeries(
  card: NbsCardId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  dims: NbsSeriesDims,
  signal?: AbortSignal,
): Promise<NbsSeriesResponse> {
  return fetchNationalJson<NbsSeriesResponse>(nbsSeriesPath(card, iso3, adminLevel, dims), {
    signal,
  });
}

/** Profile for one NBS card on one admin unit. */
export function fetchNbsProfile(
  card: NbsCardId,
  iso3: NationalIso3,
  admId: string,
  dims: NbsSeriesDims,
  signal?: AbortSignal,
): Promise<NbsProfileResponse> {
  return fetchNationalJson<NbsProfileResponse>(nbsProfilePath(card, iso3, admId, dims), { signal });
}

export function isNbsLandUseProfile(
  profile: NbsProfileResponse,
): profile is NbsLandUseProfileResponse {
  return 'land_use' in profile;
}

export function isNbsShorelineProfile(
  profile: NbsProfileResponse,
): profile is NbsShorelineProfileResponse {
  return 'shoreline_condition' in profile;
}

export function isNbsCatchmentProfile(
  profile: NbsProfileResponse,
): profile is NbsCatchmentProfileResponse {
  return !isNbsLandUseProfile(profile) && !isNbsShorelineProfile(profile);
}
