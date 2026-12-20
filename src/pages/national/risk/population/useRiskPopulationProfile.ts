import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRiskPopulationProfile } from '@/pages/national/risk/population/fetchRiskPopulation';
import type {
  PopulationLayer,
  PopulationRiskMetric,
} from '@/pages/national/risk/population/riskPopulationCopy';

/**
 * Every group for one layer at one risk metric (country ISO3 or pin).
 * The group dropdown does not refetch this query. Uses `NATIONAL_QUERY_CACHE`
 * only so a pin change does not flash another place.
 */
export function useRiskPopulationProfile(
  iso3: NationalIso3,
  admId: string,
  layer: PopulationLayer,
  metric: PopulationRiskMetric,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.riskPopulationProfile(iso3, admId, layer, metric),
    queryFn: ({ signal }) => fetchRiskPopulationProfile(iso3, admId, layer, metric, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
