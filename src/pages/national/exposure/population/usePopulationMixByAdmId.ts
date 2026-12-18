import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  POPULATION_AGE_BANDS,
  POPULATION_MIX_SEGMENTS,
} from '@/pages/national/exposure/population/populationCopy';
import { usePopulationMetrics } from '@/pages/national/exposure/population/usePopulationMetrics';
import {
  mixFromMetricQueries,
  type MixFromMetricQueries,
} from '@/pages/national/shared/composition/mixPartsByAdmId';

/**
 * Absolute age-band counts for categorical Total Mix rankings.
 * `enabled` is true while Size|Mix is offered (Total / overview), not only
 * while Mix is showing.
 */
export function usePopulationMixByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
): MixFromMetricQueries {
  const { adminLevel } = useNationalAdminLevel();
  const elderly = usePopulationMetrics(iso3, adminLevel, 'elderly', 'absolute', enabled);
  const working = usePopulationMetrics(iso3, adminLevel, 'working', 'absolute', enabled);
  const schoolage = usePopulationMetrics(iso3, adminLevel, 'schoolage', 'absolute', enabled);
  const infant = usePopulationMetrics(iso3, adminLevel, 'infant', 'absolute', enabled);

  return useMemo(
    () =>
      mixFromMetricQueries(enabled, POPULATION_AGE_BANDS, POPULATION_MIX_SEGMENTS, {
        elderly: {
          regions: elderly.data?.regions,
          isFetching: elderly.isFetching,
          isError: elderly.isError,
        },
        working: {
          regions: working.data?.regions,
          isFetching: working.isFetching,
          isError: working.isError,
        },
        schoolage: {
          regions: schoolage.data?.regions,
          isFetching: schoolage.isFetching,
          isError: schoolage.isError,
        },
        infant: {
          regions: infant.data?.regions,
          isFetching: infant.isFetching,
          isError: infant.isError,
        },
      }),
    [
      elderly.data?.regions,
      elderly.isError,
      elderly.isFetching,
      enabled,
      infant.data?.regions,
      infant.isError,
      infant.isFetching,
      schoolage.data?.regions,
      schoolage.isError,
      schoolage.isFetching,
      working.data?.regions,
      working.isError,
      working.isFetching,
    ],
  );
}
