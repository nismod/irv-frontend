import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchDirectDamageProfile } from '@/pages/national/risk/infrastructure-network/fetchDirectDamage';
import type {
  InfrastructureType,
  NetworkHazard,
} from '@/pages/national/risk/infrastructure-network/infrastructureType';

/**
 * Every asset class for one hazard and infrastructure type (country or pin).
 * The road-class dropdown does not refetch this query. Uses `NATIONAL_QUERY_CACHE`
 * only so a pin change does not flash another place.
 */
export function useDirectDamageProfile(
  iso3: NationalIso3,
  admId: string,
  hazard: NetworkHazard,
  infrastructureType: InfrastructureType,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.directDamageProfile(iso3, admId, hazard, infrastructureType),
    queryFn: ({ signal }) =>
      fetchDirectDamageProfile(iso3, admId, hazard, infrastructureType, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
