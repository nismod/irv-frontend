import { useQuery } from '@tanstack/react-query';

import { NATIONAL_QUERY_CACHE } from '@/pages/national/api/nationalApi';
import { nationalQueryKeys } from '@/pages/national/api/nationalQueryKeys';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { fetchRiskCapitalStockProfile } from '@/pages/national/risk/capital-stock/fetchRiskCapitalStock';
import type { CapitalStockRiskMetric } from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';

/**
 * Every sector at one risk metric (country ISO3 or pin).
 * The sector dropdown does not refetch this query. Uses `NATIONAL_QUERY_CACHE`
 * only so a pin change does not flash another place.
 */
export function useRiskCapitalStockProfile(
  iso3: NationalIso3,
  admId: string,
  metric: CapitalStockRiskMetric,
  enabled: boolean,
) {
  return useQuery({
    queryKey: nationalQueryKeys.riskCapitalStockProfile(iso3, admId, metric),
    queryFn: ({ signal }) => fetchRiskCapitalStockProfile(iso3, admId, metric, signal),
    enabled: enabled && admId.length > 0,
    ...NATIONAL_QUERY_CACHE,
  });
}
