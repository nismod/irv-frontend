import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchCapitalStock } from '@/pages/national/exposure/capital-stock/fetchCapitalStock';
import { useNationalQuery } from '@/pages/national/loading/useNationalQuery';
import type { CapitalStockSector } from '@/pages/national/shared/controls/capitalStockSectors';

/** Capital stock values for one country, grain, and sector. */
export function useCapitalStockMetrics(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  sector: CapitalStockSector,
  enabled: boolean,
) {
  return useNationalQuery({
    queryKey: nationalQueryKeys.exposureCapitalStock(iso3, adminLevel, sector),
    queryFn: ({ signal }) => fetchCapitalStock(iso3, adminLevel, sector, signal),
    enabled,
  });
}
