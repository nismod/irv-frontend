import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import type {
  PopulationLayer,
  PopulationRiskMetric,
} from '@/pages/national/risk/population/riskPopulationCopy';
import {
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';
import {
  WEALTH_GROUP_OPTIONS,
  type WealthGroup,
} from '@/pages/national/shared/controls/wealthGroups';

/** Session: wealth vs demographics for the Risk Population card. Not URL-mirrored. */
export const riskPopulationLayerAtom = atom<PopulationLayer>('demographics');

/** Session: wealth group for Risk Population. Not URL-mirrored. */
export const riskPopulationWealthGroupAtom = atom<WealthGroup>(WEALTH_GROUP_OPTIONS[0].value);

/** Session: demographic group for Risk Population. Not URL-mirrored. */
export const riskPopulationGroupAtom = atom<DemographicGroup>(DEMOGRAPHIC_GROUP_OPTIONS[0].value);

/** Session: risk metric for Risk Population. Not URL-mirrored. */
export const riskPopulationMetricAtom = atom<PopulationRiskMetric>(
  'average_annual_exposure_protected',
);

/** Session controls for the Risk Population card. Cards should use this hook. */
export function useRiskPopulationLayerControls() {
  const populationLayer = useAtomValue(riskPopulationLayerAtom);
  const setPopulationLayer = useSetAtom(riskPopulationLayerAtom);
  const wealthGroup = useAtomValue(riskPopulationWealthGroupAtom);
  const setWealthGroup = useSetAtom(riskPopulationWealthGroupAtom);
  const populationGroup = useAtomValue(riskPopulationGroupAtom);
  const setPopulationGroup = useSetAtom(riskPopulationGroupAtom);
  const riskMetric = useAtomValue(riskPopulationMetricAtom);
  const setRiskMetric = useSetAtom(riskPopulationMetricAtom);

  return useMemo(
    () => ({
      populationLayer,
      setPopulationLayer,
      wealthGroup,
      setWealthGroup,
      populationGroup,
      setPopulationGroup,
      riskMetric,
      setRiskMetric,
    }),
    [
      populationGroup,
      populationLayer,
      riskMetric,
      setPopulationGroup,
      setPopulationLayer,
      setRiskMetric,
      setWealthGroup,
      wealthGroup,
    ],
  );
}
