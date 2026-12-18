import { useMemo } from 'react';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  type WindDisplayMode,
  type WindReturnPeriod,
  type WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { WIND_THRESHOLD_LADDER } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindExclusiveBands';
import { useTropicalCycloneWindMetrics } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindMetrics';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';

export type WindThresholdLadder = {
  /** Cumulative `*plus` values per threshold, keyed by admin id. */
  byThreshold: Record<WindThreshold, Map<string, number>>;
  isFetching: boolean;
  isError: boolean;
};

/**
 * All six nested wind-threshold series for one RP × display mode.
 * Shared by Mix (exclusive bands) and dual-mode tooltip joins.
 */
export function useTropicalCycloneWindThresholdLadder(
  iso3: NationalIso3,
  adminLevel: NationalAdminLevel,
  returnPeriod: WindReturnPeriod,
  displayMode: WindDisplayMode,
  enabled: boolean,
): WindThresholdLadder {
  const tropicalStormPlus = useTropicalCycloneWindMetrics(
    iso3,
    adminLevel,
    returnPeriod,
    'tropical_storm_plus',
    displayMode,
    enabled,
  );
  const cat1plus = useTropicalCycloneWindMetrics(
    iso3,
    adminLevel,
    returnPeriod,
    'cat1plus',
    displayMode,
    enabled,
  );
  const cat2plus = useTropicalCycloneWindMetrics(
    iso3,
    adminLevel,
    returnPeriod,
    'cat2plus',
    displayMode,
    enabled,
  );
  const cat3plus = useTropicalCycloneWindMetrics(
    iso3,
    adminLevel,
    returnPeriod,
    'cat3plus',
    displayMode,
    enabled,
  );
  const cat4plus = useTropicalCycloneWindMetrics(
    iso3,
    adminLevel,
    returnPeriod,
    'cat4plus',
    displayMode,
    enabled,
  );
  const cat5plus = useTropicalCycloneWindMetrics(
    iso3,
    adminLevel,
    returnPeriod,
    'cat5plus',
    displayMode,
    enabled,
  );

  return useMemo(() => {
    if (!enabled) {
      const empty = {} as Record<WindThreshold, Map<string, number>>;
      for (const threshold of WIND_THRESHOLD_LADDER) {
        empty[threshold] = new Map();
      }
      return { byThreshold: empty, isFetching: false, isError: false };
    }

    const queries: Record<
      WindThreshold,
      {
        regions?: readonly NationalAdminRow[];
        isFetching: boolean;
        isError: boolean;
      }
    > = {
      tropical_storm_plus: {
        regions: tropicalStormPlus.data?.regions,
        isFetching: tropicalStormPlus.isFetching,
        isError: tropicalStormPlus.isError,
      },
      cat1plus: {
        regions: cat1plus.data?.regions,
        isFetching: cat1plus.isFetching,
        isError: cat1plus.isError,
      },
      cat2plus: {
        regions: cat2plus.data?.regions,
        isFetching: cat2plus.isFetching,
        isError: cat2plus.isError,
      },
      cat3plus: {
        regions: cat3plus.data?.regions,
        isFetching: cat3plus.isFetching,
        isError: cat3plus.isError,
      },
      cat4plus: {
        regions: cat4plus.data?.regions,
        isFetching: cat4plus.isFetching,
        isError: cat4plus.isError,
      },
      cat5plus: {
        regions: cat5plus.data?.regions,
        isFetching: cat5plus.isFetching,
        isError: cat5plus.isError,
      },
    };

    let isFetching = false;
    let isError = false;
    const byThreshold = {} as Record<WindThreshold, Map<string, number>>;
    for (const threshold of WIND_THRESHOLD_LADDER) {
      const query = queries[threshold];
      byThreshold[threshold] = absoluteByAdmId(query.regions ?? []);
      isFetching = isFetching || query.isFetching;
      isError = isError || query.isError;
    }

    return { byThreshold, isFetching, isError };
  }, [
    enabled,
    tropicalStormPlus.data?.regions,
    tropicalStormPlus.isFetching,
    tropicalStormPlus.isError,
    cat1plus.data?.regions,
    cat1plus.isFetching,
    cat1plus.isError,
    cat2plus.data?.regions,
    cat2plus.isFetching,
    cat2plus.isError,
    cat3plus.data?.regions,
    cat3plus.isFetching,
    cat3plus.isError,
    cat4plus.data?.regions,
    cat4plus.isFetching,
    cat4plus.isError,
    cat5plus.data?.regions,
    cat5plus.isFetching,
    cat5plus.isError,
  ]);
}
