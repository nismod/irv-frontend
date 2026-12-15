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

/** Session: metric for the Adaptation Potential River Catchment Restoration card. Not URL-mirrored. */
export const riverCatchmentRestorationMetricAtom = atom<AdaptationMetric>(
  ADAPTATION_METRIC_OPTIONS[0].value,
);

/** Session: planting approach for River Catchment Restoration. Not URL-mirrored. */
export const riverCatchmentRestorationApproachAtom = atom<ImplementationApproach>(
  IMPLEMENTATION_APPROACH_OPTIONS[0].id,
);

/** Session controls for the Adaptation Potential River Catchment Restoration card. Cards should use this hook. */
export function useRiverCatchmentRestorationLayerControls() {
  const metric = useAtomValue(riverCatchmentRestorationMetricAtom);
  const setMetric = useSetAtom(riverCatchmentRestorationMetricAtom);
  const approach = useAtomValue(riverCatchmentRestorationApproachAtom);
  const setApproach = useSetAtom(riverCatchmentRestorationApproachAtom);

  return useMemo(
    () => ({
      metric,
      setMetric,
      approach,
      setApproach,
    }),
    [approach, metric, setApproach, setMetric],
  );
}
