import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchTropicalCycloneWind } from '@/pages/national/hazard/tropical-cyclone-wind/fetchTropicalCycloneWind';
import type {
  WindDisplayMode,
  WindReturnPeriod,
  WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';

/** Wind values for one country, grain, RP, threshold, and display mode. */
export function useTropicalCycloneWindMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  returnPeriodYears: WindReturnPeriod,
  windThreshold: WindThreshold,
  displayMode: WindDisplayMode,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.hazardTropicalCycloneWind(
      iso3,
      adminLevel,
      returnPeriodYears,
      windThreshold,
      displayMode,
    ),
    queryFn: ({ signal }) =>
      fetchTropicalCycloneWind(
        iso3,
        adminLevel,
        returnPeriodYears,
        windThreshold,
        displayMode,
        signal,
      ),
    enabled,
  });
}
