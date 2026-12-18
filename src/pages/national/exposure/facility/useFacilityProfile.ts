import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { FacilityCard } from '@/pages/national/exposure/facility/facilityCard';
import { fetchFacilitiesProfile } from '@/pages/national/exposure/facility/fetchFacilities';

/**
 * Count + all per_100k rates for one admin unit (country ISO3 or pin).
 * Feeds the rate chart (bars + inline Facility Count), not the choropleth
 * series. Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash
 * another place.
 */
export function useFacilityProfile(
  card: FacilityCard,
  iso3: NationalIso3,
  admId: string,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.exposureFacilitiesProfile(card, iso3, admId),
    queryFn: ({ signal }) => fetchFacilitiesProfile(card, iso3, admId, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
