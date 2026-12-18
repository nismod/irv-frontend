import { useQueries } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRiskAccessibilityProfile } from '@/pages/national/risk/social-infrastructure/fetchRiskAccessibility';
import type { RiskAccessibilityProfileByGroupEntry } from '@/pages/national/risk/social-infrastructure/riskAccessibilityBarItems';
import {
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';
import type { FacilityType } from '@/pages/national/shared/controls/facilityType';
import type { TravelMode } from '@/pages/national/shared/controls/travelMode';

const DEMOGRAPHIC_GROUPS = DEMOGRAPHIC_GROUP_OPTIONS.map(
  (option) => option.value,
) as readonly DemographicGroup[];

export type { RiskAccessibilityProfileByGroupEntry };

/**
 * Place profiles for every demographic group at one facility × mode.
 * One GET per group (profile API is per-group). Shares
 * `nationalQueryKeys.riskAccessibilityProfile` with the dual facility chart’s
 * current-group fetches — this hook covers all groups at the session facility.
 */
export function useRiskAccessibilityProfilesByGroup(
  iso3: NationalIso3,
  admId: string,
  infrastructureType: FacilityType,
  mode: TravelMode,
  enabled: boolean,
) {
  const results = useQueries({
    queries: DEMOGRAPHIC_GROUPS.map((group) => ({
      queryKey: nationalQueryKeys.riskAccessibilityProfile(
        iso3,
        admId,
        infrastructureType,
        mode,
        group,
      ),
      queryFn: ({ signal }: { signal?: AbortSignal }) =>
        fetchRiskAccessibilityProfile(iso3, admId, infrastructureType, mode, group, signal),
      enabled: enabled && admId.length > 0,
      ...NATIONAL_QUERY_CACHE,
    })),
  });

  const byGroup: RiskAccessibilityProfileByGroupEntry[] = DEMOGRAPHIC_GROUPS.map((group, index) => {
    const result = results[index];
    const data = result?.data != null && result.data.adm_id === admId ? result.data : undefined;
    return { group, data };
  });
  const isPending = results.some(
    (result) => result.data == null && (result.isPending || result.isFetching),
  );
  const isError =
    results.some((result) => result.isError) && results.every((result) => result.data == null);

  return { byGroup, isPending, isError };
}
