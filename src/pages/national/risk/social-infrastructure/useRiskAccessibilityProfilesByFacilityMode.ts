import { useQueries } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRiskAccessibilityProfile } from '@/pages/national/risk/social-infrastructure/fetchRiskAccessibility';
import type { RiskAccessibilityProfileByFacilityModeEntry } from '@/pages/national/risk/social-infrastructure/riskAccessibilityBarItems';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import {
  FACILITY_TYPE_OPTIONS,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';
import { TRAVEL_MODE_OPTIONS, type TravelMode } from '@/pages/national/shared/controls/travelMode';

const FACILITY_MODE_PAIRS: readonly {
  facility: FacilityType;
  mode: TravelMode;
}[] = FACILITY_TYPE_OPTIONS.flatMap((facility) =>
  TRAVEL_MODE_OPTIONS.map((mode) => ({
    facility: facility.id,
    mode: mode.id,
  })),
);

export type { RiskAccessibilityProfileByFacilityModeEntry };

/**
 * Place profiles for every facility × travel mode at one population group.
 * Four GETs (2 facilities × 2 modes). Shares
 * `nationalQueryKeys.riskAccessibilityProfile` with the disruption dual
 * (current mode × both facilities) and the group chart (current facility ×
 * mode × all groups).
 */
export function useRiskAccessibilityProfilesByFacilityMode(
  iso3: NationalIso3,
  admId: string,
  demographicGroup: DemographicGroup,
  enabled: boolean,
) {
  const results = useQueries({
    queries: FACILITY_MODE_PAIRS.map(({ facility, mode }) => ({
      queryKey: nationalQueryKeys.riskAccessibilityProfile(
        iso3,
        admId,
        facility,
        mode,
        demographicGroup,
      ),
      queryFn: ({ signal }: { signal?: AbortSignal }) =>
        fetchRiskAccessibilityProfile(iso3, admId, facility, mode, demographicGroup, signal),
      enabled: enabled && admId.length > 0,
      ...NATIONAL_QUERY_CACHE,
    })),
  });

  const byFacilityMode: RiskAccessibilityProfileByFacilityModeEntry[] = FACILITY_MODE_PAIRS.map(
    ({ facility, mode }, index) => {
      const result = results[index];
      const data = result?.data != null && result.data.adm_id === admId ? result.data : undefined;
      return { facility, mode, data };
    },
  );
  const isPending = results.some(
    (result) => result.data == null && (result.isPending || result.isFetching),
  );
  const isError =
    results.some((result) => result.isError) && results.every((result) => result.data == null);

  return { byFacilityMode, isPending, isError };
}
