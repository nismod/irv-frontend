import { useQueries } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  fetchSocialFacilitiesCountLadder,
  type SocialFacilitiesCountLadderResponse,
} from '@/pages/national/risk/social-infrastructure/fetchSocialFacilities';
import {
  FACILITY_TYPE_OPTIONS,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';

const FACILITY_TYPES = FACILITY_TYPE_OPTIONS.map((option) => option.id);

export type SocialFacilitiesCountLadderEntry = {
  facility: FacilityType;
  data: SocialFacilitiesCountLadderResponse | undefined;
};

/**
 * Damaged-facility counts at every flood year for healthcare and schools.
 * One GET per facility type. The selected year and threshold are not part of
 * the key — the curve picks them from the payload.
 */
export function useSocialFacilitiesCountLadder(
  iso3: NationalIso3,
  admId: string,
  enabled: boolean,
) {
  const results = useQueries({
    queries: FACILITY_TYPES.map((facility) => ({
      queryKey: nationalQueryKeys.socialFacilitiesCountLadder(iso3, admId, facility),
      queryFn: ({ signal }: { signal?: AbortSignal }) =>
        fetchSocialFacilitiesCountLadder(iso3, admId, facility, signal),
      enabled: enabled && admId.length > 0,
      ...NATIONAL_QUERY_CACHE,
    })),
  });

  const ladders: SocialFacilitiesCountLadderEntry[] = FACILITY_TYPES.map((facility, index) => ({
    facility,
    data: results[index]?.data,
  }));
  const isPending = results.some(
    (result) => result.data == null && (result.isPending || result.isFetching),
  );
  const isError =
    results.some((result) => result.isError) && results.every((result) => result.data == null);

  return { ladders, isPending, isError };
}
