import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import { fetchNetwork } from '@/pages/national/exposure/network/fetchNetwork';
import type { NetworkCard } from '@/pages/national/exposure/network/networkCard';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import type { NationalAdminLevel } from '@/pages/national/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/nationalIso3';

/** Network length values for one country, grain, and card (rail or power). */
export function useNetworkMetrics(
  card: NetworkCard,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey:
      card === 'rail'
        ? nationalQueryKeys.exposureRail(iso3, adminLevel)
        : nationalQueryKeys.exposurePower(iso3, adminLevel),
    queryFn: ({ signal }) => fetchNetwork(card, iso3, adminLevel, signal),
    enabled,
  });
}
