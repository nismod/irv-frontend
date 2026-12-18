import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import { fetchRiskAccessibility } from '@/pages/national/risk/social-infrastructure/fetchRiskAccessibility';
import type {
  RiskAccessibilityDisruptionType,
  RiskAccessibilityMeasure,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import type { FacilityType } from '@/pages/national/shared/controls/facilityType';
import type { TravelMode } from '@/pages/national/shared/controls/travelMode';

/** Risk-accessibility values for one country, grain, and encoding. */
export function useRiskAccessibilityMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  infrastructureType: FacilityType,
  mode: TravelMode,
  demographicGroup: DemographicGroup,
  disruptionType: RiskAccessibilityDisruptionType,
  measure: RiskAccessibilityMeasure,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.riskAccessibility(
      iso3,
      adminLevel,
      infrastructureType,
      mode,
      demographicGroup,
      disruptionType,
      measure,
    ),
    queryFn: ({ signal }) =>
      fetchRiskAccessibility(
        iso3,
        adminLevel,
        infrastructureType,
        mode,
        demographicGroup,
        disruptionType,
        measure,
        signal,
      ),
    enabled,
  });
}
