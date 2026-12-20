import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRoadsMetrics } from '@/pages/national/exposure/roads/useRoadsMetrics';
import {
  mixFromMetricQueries,
  type MixFromMetricQueries,
} from '@/pages/national/shared/composition/mixPartsByAdmId';
import { ROAD_CLASS_BANDS, ROADS_MIX_SEGMENTS } from '@/pages/national/shared/controls/roadClass';

/**
 * Absolute Mix-class km. Mix is 100% of these five lengths for that place;
 * published All may be larger. `enabled` is true while the Mix control is
 * visible, not only while Mix is showing.
 */
export function useRoadsMixByAdmId(iso3: NationalIso3, enabled: boolean): MixFromMetricQueries {
  const { adminLevel } = useNationalAdminLevel();
  const motorway = useRoadsMetrics(iso3, adminLevel, 'motorway', enabled);
  const trunk = useRoadsMetrics(iso3, adminLevel, 'trunk', enabled);
  const primary = useRoadsMetrics(iso3, adminLevel, 'primary', enabled);
  const secondary = useRoadsMetrics(iso3, adminLevel, 'secondary', enabled);
  const tertiary = useRoadsMetrics(iso3, adminLevel, 'tertiary', enabled);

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
