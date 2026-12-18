import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchPopulation } from '@/pages/national/exposure/population/fetchPopulation';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import type { AbsolutePercentageMode } from '@/pages/national/shared/controls/absolutePercentage';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';

/** Population values for one country, grain, group, and display mode. */
export function usePopulationMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  demographicGroup: DemographicGroup,
  displayMode: AbsolutePercentageMode,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.exposurePopulation(iso3, adminLevel, demographicGroup, displayMode),
    queryFn: ({ signal }) =>
      fetchPopulation(iso3, adminLevel, demographicGroup, displayMode, signal),
    enabled,
  });
}
