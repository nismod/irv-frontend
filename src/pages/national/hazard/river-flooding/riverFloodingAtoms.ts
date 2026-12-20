import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  RIVER_FLOOD_METRIC_OPTIONS,
  type RiverFloodMetric,
  type RiverFloodReturnPeriod,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { FLOOD_RETURN_PERIOD_OPTIONS } from '@/pages/national/shared/controls/returnPeriod';

/** Session: return period for the Hazard River Flooding card. Not URL-mirrored. */
export const riverFloodReturnPeriodAtom = atom<RiverFloodReturnPeriod>(
  FLOOD_RETURN_PERIOD_OPTIONS[0].value,
);

/** Session: flood metric for the Hazard River Flooding card. Not URL-mirrored. */
export const riverFloodMetricAtom = atom<RiverFloodMetric>(RIVER_FLOOD_METRIC_OPTIONS[0].value);

/** Session controls for the Hazard River Flooding card. Cards should use this hook. */
export function useRiverFloodingLayerControls() {
  const returnPeriod = useAtomValue(riverFloodReturnPeriodAtom);
  const setReturnPeriod = useSetAtom(riverFloodReturnPeriodAtom);
  const metric = useAtomValue(riverFloodMetricAtom);
  const setMetric = useSetAtom(riverFloodMetricAtom);

  return useMemo(
    () => ({
      returnPeriod,
      setReturnPeriod,
      metric,
      setMetric,
    }),
    [metric, returnPeriod, setMetric, setReturnPeriod],
  );
}
