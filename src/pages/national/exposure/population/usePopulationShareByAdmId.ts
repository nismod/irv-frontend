import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { populationQueryDisplayMode } from '@/pages/national/exposure/population/fetchPopulation';
import { usePopulationLayerControls } from '@/pages/national/exposure/population/populationAtoms';
import { usePopulationMetrics } from '@/pages/national/exposure/population/usePopulationMetrics';
import type { AbsolutePercentageMode } from '@/pages/national/shared/controls/absolutePercentage';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';

export type PopulationShareByAdmId = {
  /**
   * Opposite display-mode magnitude for the active demographic group —
   * Absolute fill → percentage 0–100; Percentage fill → absolute headcount.
   * Same role as wind `counterpartByAdmId`.
   */
  counterpartByAdmId: ReadonlyMap<string, number>;
  isFetching: boolean;
};

function populationCounterpartDisplayMode(mode: AbsolutePercentageMode): AbsolutePercentageMode {
  return mode === 'percentage' ? 'absolute' : 'percentage';
}

/**
 * Opposite-mode counterpart for Size dual.
 * Enable only for demographic subset groups. Loads the counterpart series so
 * Size can combine Absolute/% on one line (`48.2% male (96.78K)`).
 */
export function usePopulationShareByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): PopulationShareByAdmId {
  const { adminLevel } = useNationalAdminLevel();
  const { populationGroup, displayMode } = usePopulationLayerControls();
  const queryDisplayMode = populationQueryDisplayMode(populationGroup, displayMode);
  const counterpartMode = populationCounterpartDisplayMode(queryDisplayMode);

  const counterpartMetrics = usePopulationMetrics(
    iso3,
    adminLevel,
    populationGroup,
    counterpartMode,
    enabled,
  );

  const counterpartRegions = counterpartMetrics.data?.regions;

  const counterpartByAdmId = useMemo(
    () =>
      enabled
        ? absoluteByAdmId(counterpartRegions ?? EMPTY_NATIONAL_REGIONS)
        : new Map<string, number>(),
    [counterpartRegions, enabled],
  );

  return {
    counterpartByAdmId,
    isFetching: enabled && counterpartMetrics.isFetching,
  };
}
