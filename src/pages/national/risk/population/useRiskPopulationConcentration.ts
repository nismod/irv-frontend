import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchConcentration } from '@/pages/national/shared/concentration/fetchConcentration';

/**
 * Country baseline concentration (curve + CI). The pin, group, layer, and
 * risk metric do not change this request — always national, no adapted block.
 */
export function useRiskPopulationConcentration(iso3: NationalIso3, enabled: boolean) {
  return useQuery({
    queryKey: nationalQueryKeys.concentration(iso3),
    queryFn: ({ signal }) => fetchConcentration(iso3, {}, signal),
    enabled,
    ...NATIONAL_QUERY_CACHE,
  });
}
