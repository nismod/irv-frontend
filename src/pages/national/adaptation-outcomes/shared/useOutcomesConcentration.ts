import { useQuery } from '@tanstack/react-query';

import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import { URBANISATION_THRESHOLD_CODE } from '@/pages/national/adaptation-outcomes/shared/urbanisationThresholdCode';
import type { UrbanisationThreshold } from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';
import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import {
  fetchConcentration,
  type ConcentrationQuery,
} from '@/pages/national/shared/concentration/fetchConcentration';
import type { DesignFlood } from '@/pages/national/shared/controls/returnPeriod';

const IDLE_CONCENTRATION_KEY = ['national', 'metrics', 'concentration', 'idle'] as const;

function adaptedConcentrationQuery(
  card: OutcomesCardId,
  urbanisation?: UrbanisationThreshold,
  designFlood?: DesignFlood,
): ConcentrationQuery | null {
  if (card === NATIONAL_LAYER_IDS.dryProofing) {
    return { adaptedScenario: 'dry_proofing' };
  }
  if (card === NATIONAL_LAYER_IDS.relocation) {
    if (urbanisation == null) {
      return null;
    }
    return {
      adaptedScenario: 'relocation',
      urbanisationThresholdCode: URBANISATION_THRESHOLD_CODE[urbanisation],
    };
  }
  if (urbanisation == null || designFlood == null) {
    return null;
  }
  return {
    adaptedScenario: 'flood_protection',
    urbanisationThresholdCode: URBANISATION_THRESHOLD_CODE[urbanisation],
    designReturnPeriodYears: designFlood,
  };
}

/**
 * Country baseline + adapted concentration figure for one Outcomes card.
 * One request — waits until the card’s adapted dims are complete.
 */
export function useOutcomesConcentration(
  card: OutcomesCardId,
  iso3: NationalIso3,
  enabled: boolean,
  urbanisation?: UrbanisationThreshold,
  designFlood?: DesignFlood,
) {
  const query = adaptedConcentrationQuery(card, urbanisation, designFlood);
  const ready = enabled && query != null;
  const result = useQuery({
    queryKey: query
      ? nationalQueryKeys.concentration(
          iso3,
          query.adaptedScenario ?? null,
          query.urbanisationThresholdCode ?? null,
          query.designReturnPeriodYears ?? null,
        )
      : IDLE_CONCENTRATION_KEY,
    queryFn: ({ signal }) => fetchConcentration(iso3, query!, signal),
    enabled: ready,
    ...NATIONAL_QUERY_CACHE,
  });

  return {
    baselinePoints: result.data?.baseline.points ?? [],
    adaptedPoints: result.data?.adapted?.points ?? [],
    baselineCi: result.data?.baseline.concentration_index ?? null,
    adaptedCi: result.data?.adapted?.concentration_index ?? null,
    ciChange: result.data?.adapted?.change ?? null,
    isPending: ready && result.data == null && (result.isPending || result.isFetching),
    isError: (ready && result.data == null && result.isError) || (enabled && query == null),
  };
}
