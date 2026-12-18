import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

/**
 * Baseline flood-risk curve. Hazard is `flood`, not the series hazard
 * `river_flood`. Omitted adapted_scenario means baseline-only (`adapted` null).
 */
export const CONCENTRATION_BASELINE = {
  hazard: 'flood',
  model: 'jrc',
  scenario: 'baseline_protected',
} as const;

export type ConcentrationAdaptedScenario = 'dry_proofing' | 'flood_protection' | 'relocation';

export type ConcentrationQuery = {
  hazard?: string;
  model?: string;
  /** Always `baseline_protected` for the required baseline series. */
  scenario?: typeof CONCENTRATION_BASELINE.scenario;
  /** When set, response includes adapted curve + adapted CI + change. */
  adaptedScenario?: ConcentrationAdaptedScenario;
  urbanisationThresholdCode?: string | null;
  designReturnPeriodYears?: string | null;
};

export type ConcentrationPoint = {
  cumulative_population_share: number;
  value: number;
};

export type ConcentrationBaseline = {
  points: ConcentrationPoint[];
  concentration_index: MetricFact;
};

export type ConcentrationAdapted = {
  points: ConcentrationPoint[];
  concentration_index: MetricFact;
  change: MetricFact;
};

/**
 * Country concentration figure. Not a pinned admin unit.
 * Omit `adaptedScenario` for baseline-only; pass it for Outcomes.
 */
export type ConcentrationResponse = {
  baseline: ConcentrationBaseline;
  adapted: ConcentrationAdapted | null;
};

/**
 * Country path for baseline (+ optional adapted) concentration.
 * Outcomes flood-protection and relocation also send urbanisation and,
 * for flood-protection, design return period.
 */
export function concentrationPath(iso3: NationalIso3, query: ConcentrationQuery = {}): string {
  const params = new URLSearchParams({
    hazard: query.hazard ?? CONCENTRATION_BASELINE.hazard,
    model: query.model ?? CONCENTRATION_BASELINE.model,
    scenario: query.scenario ?? CONCENTRATION_BASELINE.scenario,
  });
  if (query.adaptedScenario) {
    params.set('adapted_scenario', query.adaptedScenario);
  }
  if (query.urbanisationThresholdCode) {
    params.set('urbanisation_threshold_code', query.urbanisationThresholdCode);
  }
  if (query.designReturnPeriodYears) {
    params.set('design_return_period_years', query.designReturnPeriodYears);
  }
  return `/metrics/concentration/${iso3}?${params}`;
}

/**
 * Country concentration figure (curve points + CI scalars).
 * The pin does not change this request — always national ADM0.
 */
export function fetchConcentration(
  iso3: NationalIso3,
  query: ConcentrationQuery = {},
  signal?: AbortSignal,
): Promise<ConcentrationResponse> {
  return fetchNationalJson<ConcentrationResponse>(concentrationPath(iso3, query), {
    signal,
  });
}
