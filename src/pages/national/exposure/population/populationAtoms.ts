import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  ABSOLUTE_PERCENTAGE_OPTIONS,
  type AbsolutePercentageMode,
} from '@/pages/national/shared/controls/absolutePercentage';
import {
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';

/** Session: demographic group for the Exposure Population card. Not URL-mirrored. */
export const populationGroupAtom = atom<DemographicGroup>(DEMOGRAPHIC_GROUP_OPTIONS[0].value);

/** Session: totals vs percentages for the Exposure Population card. Not URL-mirrored. */
export const populationDisplayModeAtom = atom<AbsolutePercentageMode>(
  ABSOLUTE_PERCENTAGE_OPTIONS[0].id,
);

/** Session controls for the Exposure Population card. Cards should use this hook. */
export function usePopulationLayerControls() {
  const populationGroup = useAtomValue(populationGroupAtom);
  const setPopulationGroup = useSetAtom(populationGroupAtom);
  const displayMode = useAtomValue(populationDisplayModeAtom);
  const setDisplayMode = useSetAtom(populationDisplayModeAtom);

  return useMemo(
    () => ({
      populationGroup,
      setPopulationGroup,
      displayMode,
      setDisplayMode,
    }),
    [displayMode, populationGroup, setDisplayMode, setPopulationGroup],
  );
}
