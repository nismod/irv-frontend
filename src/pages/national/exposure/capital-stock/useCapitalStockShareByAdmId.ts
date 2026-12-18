import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useCapitalStockLayerControls } from '@/pages/national/exposure/capital-stock/capitalStockAtoms';
import { capitalStockQueryDisplayMode } from '@/pages/national/exposure/capital-stock/fetchCapitalStock';
import { useCapitalStockMetrics } from '@/pages/national/exposure/capital-stock/useCapitalStockMetrics';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';

export type CapitalStockShareByAdmId = {
  totalByAdmId: ReadonlyMap<string, number>;
  /** Present when the active fill is percentage — absolute subset USD. */
  absoluteSubsetByAdmId: ReadonlyMap<string, number> | null;
  isFetching: boolean;
};

/**
 * Absolute ``sector=total`` (and absolute subset when the fill is a share)
 * for Size dual muted counterpart. Enable only for subset sectors.
 */
export function useCapitalStockShareByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): CapitalStockShareByAdmId {
  const { adminLevel } = useNationalAdminLevel();
  const { sector, displayMode } = useCapitalStockLayerControls();
  const queryDisplayMode = capitalStockQueryDisplayMode(sector, displayMode);
  const isPercentage = queryDisplayMode === 'percentage';
  const needsTotal = enabled && sector !== 'total';
  const needsAbsoluteSubset = enabled && isPercentage;

  const totalMetrics = useCapitalStockMetrics(iso3, adminLevel, 'total', needsTotal);
  const absoluteSubsetMetrics = useCapitalStockMetrics(
    iso3,
    adminLevel,
    sector,
    needsAbsoluteSubset,
  );

  const totalRegions = totalMetrics.data?.regions;
  const absoluteSubsetRegions = absoluteSubsetMetrics.data?.regions;

  const totalByAdmId = useMemo(
    () =>
      needsTotal
        ? absoluteByAdmId(totalRegions ?? EMPTY_NATIONAL_REGIONS)
        : new Map<string, number>(),
    [needsTotal, totalRegions],
  );

  const absoluteSubsetByAdmId = useMemo(() => {
    if (!needsAbsoluteSubset) {
      return null;
    }
    return absoluteByAdmId(absoluteSubsetRegions ?? EMPTY_NATIONAL_REGIONS);
  }, [absoluteSubsetRegions, needsAbsoluteSubset]);

  const isFetching =
    (needsTotal && totalMetrics.isFetching) ||
    (needsAbsoluteSubset && absoluteSubsetMetrics.isFetching);

  return {
    totalByAdmId,
    absoluteSubsetByAdmId,
    isFetching,
  };
}
