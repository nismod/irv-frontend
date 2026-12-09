import { useMemo } from 'react';

import { useRoadsLayerControls } from '@/pages/national/exposure/roads/roadsAtoms';
import { useRoadsMetrics } from '@/pages/national/exposure/roads/useRoadsMetrics';
import { useNationalAdminLevel } from '@/pages/national/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/nationalIso3';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';

export type RoadsShareByAdmId = {
  /** Length for ``road_class=all`` keyed by ``adm_id``. */
  totalByAdmId: ReadonlyMap<string, number>;
  isFetching: boolean;
};

/**
 * Absolute ``road_class=all`` series for share-of-``all`` captions on subset classes.
 */
export function useRoadsShareByAdmId(iso3: NationalIso3, enabled: boolean): RoadsShareByAdmId {
  const { adminLevel } = useNationalAdminLevel();
  const { roadClass } = useRoadsLayerControls();
  const needsAll = enabled && roadClass !== 'all';

  const allMetrics = useRoadsMetrics(iso3, adminLevel, 'all', needsAll);
  const allRegions = allMetrics.data?.regions;

  const totalByAdmId = useMemo(
    () =>
      needsAll ? absoluteByAdmId(allRegions ?? EMPTY_NATIONAL_REGIONS) : new Map<string, number>(),
    [allRegions, needsAll],
  );

  return {
    totalByAdmId,
    isFetching: needsAll && allMetrics.isFetching,
  };
}
