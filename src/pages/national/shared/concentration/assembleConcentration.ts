import {
  OUTCOMES_CARD_PATH,
  type OutcomesCardId,
} from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import { URBANISATION_THRESHOLD_CODE } from '@/pages/national/adaptation-outcomes/shared/urbanisationThresholdCode';
import type { UrbanisationThreshold } from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';
import { fetchNationalJson, NationalApiError } from '@/pages/national/api/nationalApi';
import type { NationalIso3 } from '@/pages/national/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/nationalLayers';
import type {
  ConcentrationAdaptedScenario,
  ConcentrationPoint,
  ConcentrationQuery,
  ConcentrationResponse,
} from '@/pages/national/shared/concentration/fetchConcentration';
import {
  DESIGN_FLOOD_YEARS,
  type DesignFlood,
} from '@/pages/national/shared/controls/returnPeriod';
import { metricFactFromWire } from '@/pages/national/shared/series/metricFact';

/** Defaults mirrored from ``CONCENTRATION_BASELINE`` (avoid fetch↔assemble cycle). */
const CURVE_BASELINE = {
  hazard: 'flood',
  model: 'jrc',
  scenario: 'baseline_protected',
} as const;

type ConcentrationCurvesWire = {
  points?: ConcentrationPoint[];
};

type OutcomesConcentrationIndexWire = {
  baseline?: unknown;
  adapted?: unknown;
  change?: unknown;
};

type OutcomesProfileConcentrationWire = {
  concentration_index?: OutcomesConcentrationIndexWire;
};

function concentrationCurvesPath(
  iso3: NationalIso3,
  query: ConcentrationQuery,
  scenario: string,
): string {
  const params = new URLSearchParams({
    hazard: query.hazard ?? CURVE_BASELINE.hazard,
    model: query.model ?? CURVE_BASELINE.model,
    scenario,
  });
  if (query.urbanisationThresholdCode) {
    params.set('urbanisation_threshold_code', query.urbanisationThresholdCode);
  }
  if (query.designReturnPeriodYears) {
    params.set('design_return_period_years', query.designReturnPeriodYears);
  }
  return `/metrics/concentration-curves/${iso3}?${params}`;
}

async function fetchCurvePoints(
  iso3: NationalIso3,
  query: ConcentrationQuery,
  scenario: string,
  signal?: AbortSignal,
): Promise<ConcentrationPoint[]> {
  const wire = await fetchNationalJson<ConcentrationCurvesWire>(
    concentrationCurvesPath(iso3, query, scenario),
    { signal },
  );
  return Array.isArray(wire.points) ? wire.points : [];
}

/**
 * Adapted curve may 500 on some scenarios (flood-protection / relocation).
 * Empty points keep CI usable; do not invent bars.
 */
async function fetchAdaptedCurvePoints(
  iso3: NationalIso3,
  query: ConcentrationQuery,
  adaptedScenario: ConcentrationAdaptedScenario,
  signal?: AbortSignal,
): Promise<ConcentrationPoint[]> {
  try {
    return await fetchCurvePoints(iso3, query, adaptedScenario, signal);
  } catch (error) {
    if (error instanceof NationalApiError && (error.status === 500 || error.status === 404)) {
      return [];
    }
    throw error;
  }
}

function outcomesCardForScenario(scenario: ConcentrationAdaptedScenario): OutcomesCardId {
  if (scenario === 'dry_proofing') {
    return NATIONAL_LAYER_IDS.dryProofing;
  }
  if (scenario === 'relocation') {
    return NATIONAL_LAYER_IDS.relocation;
  }
  return NATIONAL_LAYER_IDS.floodProtection;
}

function urbanisationFromCode(code: string | null | undefined): UrbanisationThreshold | null {
  if (code == null) {
    return null;
  }
  for (const [threshold, value] of Object.entries(URBANISATION_THRESHOLD_CODE) as [
    UrbanisationThreshold,
    string,
  ][]) {
    if (value === code) {
      return threshold;
    }
  }
  return null;
}

function designFloodFromQuery(years: string | null | undefined): DesignFlood | null {
  if (years == null) {
    return null;
  }
  return (DESIGN_FLOOD_YEARS as readonly string[]).includes(years) ? (years as DesignFlood) : null;
}

function outcomesProfilePathForConcentration(
  iso3: NationalIso3,
  query: ConcentrationQuery,
): string {
  const adapted = query.adaptedScenario;
  const card = adapted != null ? outcomesCardForScenario(adapted) : NATIONAL_LAYER_IDS.dryProofing;
  const params = new URLSearchParams();
  if (card === NATIONAL_LAYER_IDS.floodProtection || card === NATIONAL_LAYER_IDS.relocation) {
    const urbanisation = urbanisationFromCode(query.urbanisationThresholdCode);
    if (urbanisation != null) {
      params.set('urbanisation_threshold', urbanisation);
    }
  }
  if (card === NATIONAL_LAYER_IDS.floodProtection) {
    const designFlood = designFloodFromQuery(query.designReturnPeriodYears);
    if (designFlood != null) {
      params.set('design_return_period_years', designFlood);
    }
  }
  const suffix = params.size > 0 ? `?${params}` : '';
  return `/metrics/adaptation-outcomes/${OUTCOMES_CARD_PATH[card]}/${iso3}/profile/${encodeURIComponent(iso3.toUpperCase())}${suffix}`;
}

/**
 * Read ``concentration_index`` from the matching outcomes profile when present.
 * Some hosts omit it on the profile; then CI facts stay null and curves still paint.
 */
async function fetchOutcomesConcentrationIndex(
  iso3: NationalIso3,
  query: ConcentrationQuery,
  signal?: AbortSignal,
): Promise<OutcomesConcentrationIndexWire | null> {
  try {
    const wire = await fetchNationalJson<OutcomesProfileConcentrationWire>(
      outcomesProfilePathForConcentration(iso3, query),
      { signal },
    );
    return wire.concentration_index ?? null;
  } catch (error) {
    if (error instanceof NationalApiError && (error.status === 404 || error.status === 422)) {
      return null;
    }
    throw error;
  }
}

/** Strip wire-only fact keys so domain facts match assembled responses. */
export function normalizeConcentrationResponse(raw: ConcentrationResponse): ConcentrationResponse {
  return {
    baseline: {
      points: raw.baseline.points,
      concentration_index: metricFactFromWire(raw.baseline.concentration_index),
    },
    adapted:
      raw.adapted == null
        ? null
        : {
            points: raw.adapted.points,
            concentration_index: metricFactFromWire(raw.adapted.concentration_index),
            change: metricFactFromWire(raw.adapted.change),
          },
  };
}

/**
 * Compose country concentration from curves + optional outcomes-profile CI when
 * ``/metrics/concentration/{iso3}`` is missing (404).
 */
export async function assembleConcentration(
  iso3: NationalIso3,
  query: ConcentrationQuery = {},
  signal?: AbortSignal,
): Promise<ConcentrationResponse> {
  const baselineScenario = query.scenario ?? CURVE_BASELINE.scenario;
  const adaptedScenario = query.adaptedScenario;

  const [baselinePoints, adaptedPoints, index] = await Promise.all([
    fetchCurvePoints(iso3, query, baselineScenario, signal),
    adaptedScenario != null
      ? fetchAdaptedCurvePoints(iso3, query, adaptedScenario, signal)
      : Promise.resolve(null),
    fetchOutcomesConcentrationIndex(iso3, query, signal),
  ]);

  const baseline: ConcentrationResponse['baseline'] = {
    points: baselinePoints,
    concentration_index: metricFactFromWire(index?.baseline),
  };

  if (adaptedScenario == null || adaptedPoints == null) {
    return { baseline, adapted: null };
  }

  return {
    baseline,
    adapted: {
      points: adaptedPoints,
      concentration_index: metricFactFromWire(index?.adapted),
      change: metricFactFromWire(index?.change),
    },
  };
}
