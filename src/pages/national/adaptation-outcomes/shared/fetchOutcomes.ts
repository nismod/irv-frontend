import {
  OUTCOMES_CARD_PATH,
  type OutcomesCardId,
} from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import type { OutcomesSeriesEncoding } from '@/pages/national/adaptation-outcomes/shared/outcomesSeriesEncoding';
import type { UrbanisationThreshold } from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';
import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import type { DesignFlood } from '@/pages/national/shared/controls/returnPeriod';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type OutcomesSeriesResponse = {
  regions: NationalAdminRow[];
};

/** Adapted / avoided stack facts — BCR/CER use totals client-side. */
export type OutcomesStackStats = {
  adapted: MetricFact;
  avoided: MetricFact;
};

export type OutcomesProfileResponse = {
  adm_id: string;
  name: string;
  cost_quantity: MetricFact;
  cost_lower: MetricFact | null;
  cost_upper: MetricFact | null;
  economic: Record<string, OutcomesStackStats>;
  social: Record<string, OutcomesStackStats>;
};

export type OutcomesScenarioDims = {
  urbanisation?: UrbanisationThreshold;
  designFlood?: DesignFlood;
};

function encodingQuery(encoding: OutcomesSeriesEncoding): URLSearchParams {
  const query = new URLSearchParams({
    metric: encoding.metric,
    statistic: encoding.statistic,
  });
  if (encoding.sector != null) {
    query.set('sector', encoding.sector);
  }
  if (encoding.wealthGroup != null) {
    query.set('wealth_group', encoding.wealthGroup);
  }
  return query;
}

function scenarioQuery(card: OutcomesCardId, scenario: OutcomesScenarioDims): URLSearchParams {
  const query = new URLSearchParams();
  if (card === NATIONAL_LAYER_IDS.floodProtection || card === NATIONAL_LAYER_IDS.relocation) {
    if (scenario.urbanisation == null) {
      throw new Error(`urbanisation required for ${card}`);
    }
    query.set('urbanisation_threshold', scenario.urbanisation);
  }
  if (card === NATIONAL_LAYER_IDS.floodProtection) {
    if (scenario.designFlood == null) {
      throw new Error('designFlood required for flood-protection');
    }
    query.set('design_return_period_years', scenario.designFlood);
  }
  return query;
}

export function outcomesSeriesPath(
  card: OutcomesCardId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  encoding: OutcomesSeriesEncoding,
  scenario: OutcomesScenarioDims = {},
): string {
  const query = encodingQuery(encoding);
  for (const [key, value] of scenarioQuery(card, scenario)) {
    query.set(key, value);
  }
  return `/metrics/adaptation-outcomes/${OUTCOMES_CARD_PATH[card]}/${iso3}/${adminLevel}?${query}`;
}

export function outcomesProfilePath(
  card: OutcomesCardId,
  iso3: NationalIso3,
  admId: string,
  scenario: OutcomesScenarioDims = {},
): string {
  const query = scenarioQuery(card, scenario);
  const suffix = query.size > 0 ? `?${query}` : '';
  return `/metrics/adaptation-outcomes/${OUTCOMES_CARD_PATH[card]}/${iso3}/profile/${encodeURIComponent(admId)}${suffix}`;
}

export function fetchOutcomesSeries(
  card: OutcomesCardId,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  encoding: OutcomesSeriesEncoding,
  scenario?: OutcomesScenarioDims,
  signal?: AbortSignal,
): Promise<OutcomesSeriesResponse> {
  return fetchNationalJson<OutcomesSeriesResponse>(
    outcomesSeriesPath(card, iso3, adminLevel, encoding, scenario),
    { signal },
  );
}

export function fetchOutcomesProfile(
  card: OutcomesCardId,
  iso3: NationalIso3,
  admId: string,
  scenario?: OutcomesScenarioDims,
  signal?: AbortSignal,
): Promise<OutcomesProfileResponse> {
  return fetchNationalJson<OutcomesProfileResponse>(
    outcomesProfilePath(card, iso3, admId, scenario),
    { signal },
  );
}
