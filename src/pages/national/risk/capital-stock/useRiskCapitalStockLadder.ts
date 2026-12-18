import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRiskCapitalStockLadder } from '@/pages/national/risk/capital-stock/fetchRiskCapitalStock';
import type { CapitalStockSector } from '@/pages/national/shared/controls/capitalStockSectors';

/**
 * All seven flood return periods for one sector at one admin id.
 * Unpinned, the caller passes the country ISO3; a pin passes the feature id.
 * The selected return period is not part of the key. Uses `NATIONAL_QUERY_CACHE` only.
 */
export function useRiskCapitalStockLadder(
  iso3: NationalIso3,
  admId: string,
  sector: CapitalStockSector,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.riskCapitalStockLadder(iso3, admId, sector),
    queryFn: ({ signal }) => fetchRiskCapitalStockLadder(iso3, admId, sector, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
