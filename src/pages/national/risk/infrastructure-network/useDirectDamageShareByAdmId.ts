import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useDirectDamageLayerControls } from '@/pages/national/risk/infrastructure-network/directDamageAtoms';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import { useDirectDamageMetrics } from '@/pages/national/risk/infrastructure-network/useDirectDamageMetrics';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';

export type DirectDamageShareByAdmId = {
  /** EAD for ``asset_class=all`` keyed by ``adm_id``. */
  totalByAdmId: ReadonlyMap<string, number>;
  isFetching: boolean;
};

/**
 * Absolute ``asset_class=all`` series for share-of-all captions on subset
 * road classes. Rail and power never enable this path.
 */
export function useDirectDamageShareByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): DirectDamageShareByAdmId {
  const { adminLevel } = useNationalAdminLevel();
  const { hazard, infrastructureType } = useInfrastructureNetworkRiskControls();
  const { roadClass } = useDirectDamageLayerControls();
  const needsAll = enabled && infrastructureType === 'road' && roadClass !== 'all';

  const allMetrics = useDirectDamageMetrics(
    iso3,
    adminLevel,
    hazard,
    infrastructureType,
    'all',
    needsAll,
  );

  const totalByAdmId = useMemo(
    () =>
      needsAll
        ? absoluteByAdmId(allMetrics.data?.regions ?? EMPTY_NATIONAL_REGIONS)
        : new Map<string, number>(),
    [needsAll, allMetrics.data?.regions],
  );

  return {
    totalByAdmId,
    isFetching: needsAll && allMetrics.isFetching,
  };
}
