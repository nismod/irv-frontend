import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiskCapitalStockLayerControls } from '@/pages/national/risk/capital-stock/riskCapitalStockAtoms';
import { useRiskCapitalStockMetrics } from '@/pages/national/risk/capital-stock/useRiskCapitalStockMetrics';
import {
  mixFromMetricQueries,
  type MixFromMetricQueries,
} from '@/pages/national/shared/composition/mixPartsByAdmId';
import {
  CAPITAL_STOCK_MIX_SEGMENTS,
  CAPITAL_STOCK_SECTOR_BANDS,
} from '@/pages/national/shared/controls/capitalStockSectors';

/**
 * Absolute Mix-sector loss. `enabled` is true while the Mix control is
 * visible, not only while Mix is showing. Every part uses the same risk
 * metric as the map.
 */
export function useRiskCapitalStockMixByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): MixFromMetricQueries {
  const { adminLevel } = useNationalAdminLevel();
  const { riskMetric } = useRiskCapitalStockLayerControls();
  const residential = useRiskCapitalStockMetrics(
    iso3,
    adminLevel,
    'residential',
    riskMetric,
    enabled,
  );
  const nonResidential = useRiskCapitalStockMetrics(
    iso3,
    adminLevel,
    'non_residential',
    riskMetric,
    enabled,
  );
  const infrastructure = useRiskCapitalStockMetrics(
    iso3,
    adminLevel,
    'infrastructure',
    riskMetric,
    enabled,
  );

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
