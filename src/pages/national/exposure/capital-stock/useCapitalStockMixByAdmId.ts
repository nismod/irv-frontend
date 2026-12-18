import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useCapitalStockMetrics } from '@/pages/national/exposure/capital-stock/useCapitalStockMetrics';
import {
  mixFromMetricQueries,
  type MixFromMetricQueries,
} from '@/pages/national/shared/composition/mixPartsByAdmId';
import {
  CAPITAL_STOCK_MIX_SEGMENTS,
  CAPITAL_STOCK_SECTOR_BANDS,
} from '@/pages/national/shared/controls/capitalStockSectors';

/**
 * Absolute Mix-sector amounts. `enabled` is true while the Mix control is
 * visible, not only while Mix is showing.
 */
export function useCapitalStockMixByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): MixFromMetricQueries {
  const { adminLevel } = useNationalAdminLevel();
  const residential = useCapitalStockMetrics(iso3, adminLevel, 'residential', enabled);
  const nonResidential = useCapitalStockMetrics(iso3, adminLevel, 'non_residential', enabled);
  const infrastructure = useCapitalStockMetrics(iso3, adminLevel, 'infrastructure', enabled);

  return useMemo(
    () =>
      mixFromMetricQueries(enabled, CAPITAL_STOCK_SECTOR_BANDS, CAPITAL_STOCK_MIX_SEGMENTS, {
        residential: {
          regions: residential.data?.regions,
          isFetching: residential.isFetching,
          isError: residential.isError,
        },
        non_residential: {
          regions: nonResidential.data?.regions,
          isFetching: nonResidential.isFetching,
          isError: nonResidential.isError,
        },
        infrastructure: {
          regions: infrastructure.data?.regions,
          isFetching: infrastructure.isFetching,
          isError: infrastructure.isError,
        },
      }),
    [
      enabled,
      infrastructure.data?.regions,
      infrastructure.isError,
      infrastructure.isFetching,
      nonResidential.data?.regions,
      nonResidential.isError,
      nonResidential.isFetching,
      residential.data?.regions,
      residential.isError,
      residential.isFetching,
    ],
  );
}
