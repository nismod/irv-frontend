import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchNetworkProfile } from '@/pages/national/exposure/network/fetchNetwork';
import type { NetworkCard } from '@/pages/national/exposure/network/networkCard';

/**
 * Absolute network length for one admin unit (country ISO3 or pin).
 * Detail-pane only — not the choropleth series.
 * Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash another place.
 */
export function useNetworkProfile(
  card: NetworkCard,
  iso3: NationalIso3,
  admId: string,
  enabled: boolean,
) {
  return useQuery({
    queryKey:
      card === 'rail'
        ? nationalQueryKeys.exposureRailProfile(iso3, admId)
        : nationalQueryKeys.exposurePowerProfile(iso3, admId),
    queryFn: ({ signal }) => fetchNetworkProfile(card, iso3, admId, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
