import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  ADAPTATION_METRIC_OPTIONS,
  type AdaptationMetric,
} from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import {
  IMPLEMENTATION_APPROACH_OPTIONS,
  type ImplementationApproach,
} from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import {
  SHORELINE_CONDITION_OPTIONS,
  type ShorelineCondition,
} from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';

/** Session: shoreline condition for the Adaptation Potential Mangroves card. Not URL-mirrored. */
export const mangrovesShorelineAtom = atom<ShorelineCondition>(
  SHORELINE_CONDITION_OPTIONS[0].value,
);

/** Session: metric for Mangroves. Not URL-mirrored. */
export const mangrovesMetricAtom = atom<AdaptationMetric>(ADAPTATION_METRIC_OPTIONS[0].value);

/** Session: restoration approach for Mangroves. Not URL-mirrored. */
export const mangrovesApproachAtom = atom<ImplementationApproach>(
  IMPLEMENTATION_APPROACH_OPTIONS[0].id,
);

/** Session controls for the Adaptation Potential Mangroves card. Cards should use this hook. */
export function useMangrovesLayerControls() {
  const shoreline = useAtomValue(mangrovesShorelineAtom);
  const setShoreline = useSetAtom(mangrovesShorelineAtom);
  const metric = useAtomValue(mangrovesMetricAtom);
  const setMetric = useSetAtom(mangrovesMetricAtom);
  const approach = useAtomValue(mangrovesApproachAtom);
  const setApproach = useSetAtom(mangrovesApproachAtom);

  return useMemo(
    () => ({
      shoreline,
      setShoreline,
      metric,
      setMetric,
      approach,
      setApproach,
    }),
    [approach, metric, setApproach, setMetric, setShoreline, shoreline],
  );
}
