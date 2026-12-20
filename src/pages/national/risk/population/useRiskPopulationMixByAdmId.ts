import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  POPULATION_AGE_BANDS,
  POPULATION_MIX_SEGMENTS,
} from '@/pages/national/exposure/population/populationCopy';
import type {
  PopulationRiskMetric,
  RiskPopulationMixPartition,
} from '@/pages/national/risk/population/riskPopulationCopy';
import { useRiskPopulationMetrics } from '@/pages/national/risk/population/useRiskPopulationMetrics';
import {
  mixFromMetricQueries,
  type MixFromMetricQueries,
} from '@/pages/national/shared/composition/mixPartsByAdmId';
import {
  WEALTH_MIX_BANDS,
  WEALTH_MIX_SEGMENTS,
} from '@/pages/national/vulnerability/wealth-distribution/wealthDistributionCopy';

/**
 * Absolute Mix-partition exposure for categorical rankings.
 * `enabled` is true while Size|Mix is offered, not only while Mix is showing.
 * Age and wealth queries stay mounted; the unused partition is `enabled: false`.
 * Every part uses the same risk metric as the map.
 */
export function useRiskPopulationMixByAdmId(
  iso3: NationalIso3,
  enabled: boolean,
  metric: PopulationRiskMetric,
  partition: RiskPopulationMixPartition | null,
): MixFromMetricQueries {
  const { adminLevel } = useNationalAdminLevel();
  const ageEnabled = enabled && partition === 'age';
  const wealthEnabled = enabled && partition === 'wealth';

  const elderly = useRiskPopulationMetrics(
    iso3,
    adminLevel,
    'demographics',
    'elderly',
    metric,
    ageEnabled,
  );
  const working = useRiskPopulationMetrics(
    iso3,
    adminLevel,
    'demographics',
    'working',
    metric,
    ageEnabled,
  );
  const schoolage = useRiskPopulationMetrics(
    iso3,
    adminLevel,
    'demographics',
    'schoolage',
    metric,
    ageEnabled,
  );
  const infant = useRiskPopulationMetrics(
    iso3,
    adminLevel,
    'demographics',
    'infant',
    metric,
    ageEnabled,
  );
  const q5 = useRiskPopulationMetrics(iso3, adminLevel, 'wealth', 'q5', metric, wealthEnabled);
  const q4 = useRiskPopulationMetrics(iso3, adminLevel, 'wealth', 'q4', metric, wealthEnabled);
  const q3 = useRiskPopulationMetrics(iso3, adminLevel, 'wealth', 'q3', metric, wealthEnabled);
  const q2 = useRiskPopulationMetrics(iso3, adminLevel, 'wealth', 'q2', metric, wealthEnabled);
  const q1 = useRiskPopulationMetrics(iso3, adminLevel, 'wealth', 'q1', metric, wealthEnabled);

  return useMemo(() => {
    if (partition === 'wealth') {
      return mixFromMetricQueries(wealthEnabled, WEALTH_MIX_BANDS, WEALTH_MIX_SEGMENTS, {
        q5: {
          regions: q5.data?.regions,
          isFetching: q5.isFetching,
          isError: q5.isError,
        },
        q4: {
          regions: q4.data?.regions,
          isFetching: q4.isFetching,
          isError: q4.isError,
        },
        q3: {
          regions: q3.data?.regions,
          isFetching: q3.isFetching,
          isError: q3.isError,
        },
        q2: {
          regions: q2.data?.regions,
          isFetching: q2.isFetching,
          isError: q2.isError,
        },
        q1: {
          regions: q1.data?.regions,
          isFetching: q1.isFetching,
          isError: q1.isError,
        },
      });
    }

    return mixFromMetricQueries(ageEnabled, POPULATION_AGE_BANDS, POPULATION_MIX_SEGMENTS, {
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
    });
  }, [
    ageEnabled,
    elderly.data?.regions,
    elderly.isError,
    elderly.isFetching,
    infant.data?.regions,
    infant.isError,
    infant.isFetching,
    partition,
    q1.data?.regions,
    q1.isError,
    q1.isFetching,
    q2.data?.regions,
    q2.isError,
    q2.isFetching,
    q3.data?.regions,
    q3.isError,
    q3.isFetching,
    q4.data?.regions,
    q4.isError,
    q4.isFetching,
    q5.data?.regions,
    q5.isError,
    q5.isFetching,
    schoolage.data?.regions,
    schoolage.isError,
    schoolage.isFetching,
    wealthEnabled,
    working.data?.regions,
    working.isError,
    working.isFetching,
  ]);
}
