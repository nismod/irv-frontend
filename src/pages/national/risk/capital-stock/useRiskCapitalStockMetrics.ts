import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import { fetchRiskCapitalStock } from '@/pages/national/risk/capital-stock/fetchRiskCapitalStock';
import type { CapitalStockRiskMetric } from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import type { CapitalStockSector } from '@/pages/national/shared/controls/capitalStockSectors';

/** Capital-stock risk values for one country, grain, sector, and metric. */
export function useRiskCapitalStockMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  sector: CapitalStockSector,
  metric: CapitalStockRiskMetric,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.riskCapitalStock(iso3, adminLevel, sector, metric),
    queryFn: ({ signal }) => fetchRiskCapitalStock(iso3, adminLevel, sector, metric, signal),
    enabled,
  });
}
