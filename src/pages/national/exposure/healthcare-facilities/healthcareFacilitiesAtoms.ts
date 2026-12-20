import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  FACILITY_METRIC_OPTIONS,
  type FacilityMetric,
} from '@/pages/national/exposure/facility/facilityMetric';
import {
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';

/** Session: count vs per 100k for the Exposure Healthcare facilities card. Not URL-mirrored. */
export const healthcareFacilitiesMetricAtom = atom<FacilityMetric>(FACILITY_METRIC_OPTIONS[0].id);

/** Session: population group for healthcare per 100k. Not URL-mirrored. */
export const healthcareFacilitiesPopulationGroupAtom = atom<DemographicGroup>(
  DEMOGRAPHIC_GROUP_OPTIONS[0].value,
);

/** Session controls for the Exposure Healthcare facilities card. Cards should use this hook. */
export function useHealthcareFacilitiesLayerControls() {
  const metric = useAtomValue(healthcareFacilitiesMetricAtom);
  const setMetric = useSetAtom(healthcareFacilitiesMetricAtom);
  const populationGroup = useAtomValue(healthcareFacilitiesPopulationGroupAtom);
  const setPopulationGroup = useSetAtom(healthcareFacilitiesPopulationGroupAtom);

  return useMemo(
    () => ({
      metric,
      setMetric,
      populationGroup,
      setPopulationGroup,
    }),
    [metric, populationGroup, setMetric, setPopulationGroup],
  );
}
