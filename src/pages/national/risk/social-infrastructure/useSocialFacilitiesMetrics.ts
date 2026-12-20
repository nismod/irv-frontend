import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import { fetchSocialFacilities } from '@/pages/national/risk/social-infrastructure/fetchSocialFacilities';
import type {
  DamageThreshold,
  SocialFacilityMetric,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import type { FacilityType } from '@/pages/national/shared/controls/facilityType';
import type { FloodReturnPeriod } from '@/pages/national/shared/controls/returnPeriod';

/** Social-facilities values for one country, grain, facility, and metric mode. */
export function useSocialFacilitiesMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  infrastructureType: FacilityType,
  metric: SocialFacilityMetric,
  returnPeriodYears: FloodReturnPeriod | null,
  damageThreshold: DamageThreshold | null,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.socialFacilities(
      iso3,
      adminLevel,
      infrastructureType,
      metric,
      returnPeriodYears,
      damageThreshold,
    ),
    queryFn: ({ signal }) =>
      fetchSocialFacilities(
        iso3,
        adminLevel,
        infrastructureType,
        metric,
        returnPeriodYears,
        damageThreshold,
        signal,
      ),
    enabled,
  });
}
