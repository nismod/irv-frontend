import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  fetchRiskPopulationLadder,
  type RiskPopulationGroup,
} from '@/pages/national/risk/population/fetchRiskPopulation';
import type { PopulationLayer } from '@/pages/national/risk/population/riskPopulationCopy';

/**
 * All seven flood return periods for one group at one admin id.
 * Unpinned, the caller passes the country ISO3; a pin passes the feature id.
 * The selected return period is not part of the key. Uses `NATIONAL_QUERY_CACHE` only.
 */
export function useRiskPopulationLadder(
  iso3: NationalIso3,
  admId: string,
  layer: PopulationLayer,
  group: RiskPopulationGroup,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.riskPopulationLadder(iso3, admId, layer, group),
    queryFn: ({ signal }) => fetchRiskPopulationLadder(iso3, admId, layer, group, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
