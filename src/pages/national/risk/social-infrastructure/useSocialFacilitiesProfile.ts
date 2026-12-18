import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchSocialFacilitiesProfile } from '@/pages/national/risk/social-infrastructure/fetchSocialFacilities';
import type { FacilityType } from '@/pages/national/shared/controls/facilityType';
import type { FloodReturnPeriod } from '@/pages/national/shared/controls/returnPeriod';

/**
 * Place readout for one facility type on one admin unit (country or pin).
 * Always EAD plus every damage threshold at the selected RP — independent of
 * the map metric. Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash
 * another place.
 */
export function useSocialFacilitiesProfile(
  iso3: NationalIso3,
  admId: string,
  infrastructureType: FacilityType,
  returnPeriodYears: FloodReturnPeriod,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.socialFacilitiesProfile(
      iso3,
      admId,
      infrastructureType,
      returnPeriodYears,
    ),
    queryFn: ({ signal }) =>
      fetchSocialFacilitiesProfile(iso3, admId, infrastructureType, returnPeriodYears, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
