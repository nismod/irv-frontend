import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRiverFlooding } from '@/pages/national/hazard/river-flooding/fetchRiverFlooding';
import type {
  RiverFloodMetric,
  RiverFloodReturnPeriod,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';

/** River flooding values for one country, grain, return period, and metric. */
export function useRiverFloodingMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  returnPeriodYears: RiverFloodReturnPeriod,
  metric: RiverFloodMetric,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.hazardRiverFlooding(iso3, adminLevel, returnPeriodYears, metric),
    queryFn: ({ signal }) =>
      fetchRiverFlooding(iso3, adminLevel, returnPeriodYears, metric, signal),
    enabled,
  });
}
