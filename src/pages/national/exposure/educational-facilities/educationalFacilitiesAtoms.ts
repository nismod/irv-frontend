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

/** Session: count vs per 100k for the Exposure Educational facilities card. Not URL-mirrored. */
export const educationalFacilitiesMetricAtom = atom<FacilityMetric>(FACILITY_METRIC_OPTIONS[0].id);

/** Session: population group for educational facilities per 100k. Not URL-mirrored. */
export const educationalFacilitiesPopulationGroupAtom = atom<DemographicGroup>(
  DEMOGRAPHIC_GROUP_OPTIONS[0].value,
);

/** Session controls for the Exposure Educational facilities card. Cards should use this hook. */
export function useEducationalFacilitiesLayerControls() {
  const metric = useAtomValue(educationalFacilitiesMetricAtom);
  const setMetric = useSetAtom(educationalFacilitiesMetricAtom);
  const populationGroup = useAtomValue(educationalFacilitiesPopulationGroupAtom);
  const setPopulationGroup = useSetAtom(educationalFacilitiesPopulationGroupAtom);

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
