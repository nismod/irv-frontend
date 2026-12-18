import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRiskAccessibilityProfile } from '@/pages/national/risk/social-infrastructure/fetchRiskAccessibility';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import type { FacilityType } from '@/pages/national/shared/controls/facilityType';
import type { TravelMode } from '@/pages/national/shared/controls/travelMode';

/**
 * Profile for one facility, mode, and group on one admin unit (country or pin).
 * Always all five published disruption metrics — independent of map encoding.
 * Uses `NATIONAL_QUERY_CACHE` only so a pin change does not flash another place.
 */
export function useRiskAccessibilityProfile(
  iso3: NationalIso3,
  admId: string,
  infrastructureType: FacilityType,
  mode: TravelMode,
  demographicGroup: DemographicGroup,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.riskAccessibilityProfile(
      iso3,
      admId,
      infrastructureType,
      mode,
      demographicGroup,
    ),
    queryFn: ({ signal }) =>
      fetchRiskAccessibilityProfile(
        iso3,
        admId,
        infrastructureType,
        mode,
        demographicGroup,
        signal,
      ),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
