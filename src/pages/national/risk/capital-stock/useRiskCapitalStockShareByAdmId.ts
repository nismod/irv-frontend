import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiskCapitalStockLayerControls } from '@/pages/national/risk/capital-stock/riskCapitalStockAtoms';
import { useRiskCapitalStockMetrics } from '@/pages/national/risk/capital-stock/useRiskCapitalStockMetrics';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';

export type RiskCapitalStockShareByAdmId = {
  totalByAdmId: ReadonlyMap<string, number>;
  isFetching: boolean;
};

/**
 * Absolute `sector=total` series at the same risk metric, for share-of-total
 * captions on subset sectors.
 */
export function useRiskCapitalStockShareByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): RiskCapitalStockShareByAdmId {
  const { adminLevel } = useNationalAdminLevel();
  const { sector, riskMetric } = useRiskCapitalStockLayerControls();
  const needsTotal = enabled && sector !== 'total';

  const totalMetrics = useRiskCapitalStockMetrics(
    iso3,
    adminLevel,
    'total',
    riskMetric,
    needsTotal,
  );

  const totalByAdmId = useMemo(
    () =>
      needsTotal
        ? absoluteByAdmId(totalMetrics.data?.regions ?? EMPTY_NATIONAL_REGIONS)
        : new Map<string, number>(),
    [needsTotal, totalMetrics.data?.regions],
  );

  return {
    totalByAdmId,
    isFetching: needsTotal && totalMetrics.isFetching,
  };
}
