import { useMemo } from 'react';

import {
  FLOOD_MIX_SEGMENTS,
  FLOOD_URBANISATION_BANDS,
} from '@/pages/national/adaptation-potential/flood/floodCopy';
import { useFloodMetrics } from '@/pages/national/adaptation-potential/flood/useFloodMetrics';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import {
  mixFromMetricQueries,
  type MixFromMetricQueries,
} from '@/pages/national/shared/composition/mixPartsByAdmId';

/**
 * Absolute Mix-class km. Mix is 100% of rural + town + city; published total
 * may be larger. `enabled` is true while the Mix control is visible (River
 * Network Context), not only while Mix is showing.
 */
export function useRiverNetworkMixByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): MixFromMetricQueries {
  const { adminLevel } = useNationalAdminLevel();
  const card = NATIONAL_LAYER_IDS.riverNetworkContext;
  const rural = useFloodMetrics(card, iso3, adminLevel, { urbanisation: 'rural' }, enabled);
  const town = useFloodMetrics(card, iso3, adminLevel, { urbanisation: 'town' }, enabled);
  const city = useFloodMetrics(card, iso3, adminLevel, { urbanisation: 'city' }, enabled);

  return useMemo(
    () =>
      mixFromMetricQueries(enabled, FLOOD_URBANISATION_BANDS, FLOOD_MIX_SEGMENTS, {
        rural: {
          regions: rural.data?.regions,
          isFetching: rural.isFetching,
          isError: rural.isError,
        },
        town: {
          regions: town.data?.regions,
          isFetching: town.isFetching,
          isError: town.isError,
        },
        city: {
          regions: city.data?.regions,
          isFetching: city.isFetching,
          isError: city.isError,
        },
      }),
    [
      city.data?.regions,
      city.isError,
      city.isFetching,
      enabled,
      rural.data?.regions,
      rural.isError,
      rural.isFetching,
      town.data?.regions,
      town.isError,
      town.isFetching,
    ],
  );
}
