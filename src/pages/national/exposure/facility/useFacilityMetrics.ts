import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { FacilityCard } from '@/pages/national/exposure/facility/facilityCard';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import { fetchFacilities } from '@/pages/national/exposure/facility/fetchFacilities';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';

/** Facility values for one country, grain, card, metric, and demographic group. */
export function useFacilityMetrics(
  card: FacilityCard,
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  metric: FacilityMetric,
  demographicGroup: DemographicGroup,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.exposureFacilities(
      card,
      iso3,
      adminLevel,
      metric,
      demographicGroup,
    ),
    queryFn: ({ signal }) =>
      fetchFacilities(card, iso3, adminLevel, metric, demographicGroup, signal),
    enabled,
  });
}
