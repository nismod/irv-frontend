import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import { useDirectDamageMetrics } from '@/pages/national/risk/infrastructure-network/useDirectDamageMetrics';
import {
  mixFromMetricQueries,
  type MixFromMetricQueries,
} from '@/pages/national/shared/composition/mixPartsByAdmId';
import { ROAD_CLASS_BANDS, ROADS_MIX_SEGMENTS } from '@/pages/national/shared/controls/roadClass';

/**
 * Absolute Mix-class EAD. Mix is 100% of these five class amounts; published
 * All may be larger. `enabled` is true while the Mix control is visible
 * (roads only), not only while Mix is showing.
 */
export function useDirectDamageMixByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): MixFromMetricQueries {
  const { adminLevel } = useNationalAdminLevel();
  const { hazard } = useInfrastructureNetworkRiskControls();
  const motorway = useDirectDamageMetrics(iso3, adminLevel, hazard, 'road', 'motorway', enabled);
  const trunk = useDirectDamageMetrics(iso3, adminLevel, hazard, 'road', 'trunk', enabled);
  const primary = useDirectDamageMetrics(iso3, adminLevel, hazard, 'road', 'primary', enabled);
  const secondary = useDirectDamageMetrics(iso3, adminLevel, hazard, 'road', 'secondary', enabled);
  const tertiary = useDirectDamageMetrics(iso3, adminLevel, hazard, 'road', 'tertiary', enabled);

  return useMemo(
    () =>
      mixFromMetricQueries(enabled, ROAD_CLASS_BANDS, ROADS_MIX_SEGMENTS, {
        motorway: {
          regions: motorway.data?.regions,
          isFetching: motorway.isFetching,
          isError: motorway.isError,
        },
        trunk: {
          regions: trunk.data?.regions,
          isFetching: trunk.isFetching,
          isError: trunk.isError,
        },
        primary: {
          regions: primary.data?.regions,
          isFetching: primary.isFetching,
          isError: primary.isError,
        },
        secondary: {
          regions: secondary.data?.regions,
          isFetching: secondary.isFetching,
          isError: secondary.isError,
        },
        tertiary: {
          regions: tertiary.data?.regions,
          isFetching: tertiary.isFetching,
          isError: tertiary.isError,
        },
      }),
    [
      enabled,
      motorway.data?.regions,
      motorway.isError,
      motorway.isFetching,
      primary.data?.regions,
      primary.isError,
      primary.isFetching,
      secondary.data?.regions,
      secondary.isError,
      secondary.isFetching,
      tertiary.data?.regions,
      tertiary.isError,
      tertiary.isFetching,
      trunk.data?.regions,
      trunk.isError,
      trunk.isFetching,
    ],
  );
}
