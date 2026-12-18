import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchPopulationProfile } from '@/pages/national/exposure/population/fetchPopulation';

/**
 * Absolute demographic profile for one admin unit (country ISO3 or pin).
 * Independent of map group / Absolute|Percentage — detail-pane only.
 * Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash another place.
 */
export function usePopulationProfile(iso3: NationalIso3, admId: string, enabled: boolean) {
  return useQuery({
    queryKey: nationalQueryKeys.exposurePopulationProfile(iso3, admId),
    queryFn: ({ signal }) => fetchPopulationProfile(iso3, admId, signal),
    enabled,
    ...NATIONAL_QUERY_CACHE,
  });
}
