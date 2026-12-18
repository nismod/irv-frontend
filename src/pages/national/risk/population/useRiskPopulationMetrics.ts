import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import {
  fetchRiskPopulation,
  type RiskPopulationGroup,
} from '@/pages/national/risk/population/fetchRiskPopulation';
import type {
  PopulationLayer,
  PopulationRiskMetric,
} from '@/pages/national/risk/population/riskPopulationCopy';

/** Population-risk values for one country, grain, layer, group, and metric. */
export function useRiskPopulationMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  layer: PopulationLayer,
  group: RiskPopulationGroup,
  metric: PopulationRiskMetric,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.riskPopulation(iso3, adminLevel, layer, group, metric),
    queryFn: ({ signal }) => fetchRiskPopulation(iso3, adminLevel, layer, group, metric, signal),
    enabled,
  });
}
