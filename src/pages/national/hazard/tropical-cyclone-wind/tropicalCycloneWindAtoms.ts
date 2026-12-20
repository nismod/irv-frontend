import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  WIND_DISPLAY_MODE_OPTIONS,
  WIND_THRESHOLD_OPTIONS,
  type WindDisplayMode,
  type WindReturnPeriod,
  type WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';

/**
 * Session: return period for the Hazard Tropical Cyclone Wind card.
 * Not URL-mirrored. Default RP1000 — most places have exposed area to show.
 */
export const tropicalCycloneWindReturnPeriodAtom = atom<WindReturnPeriod>('1000');

/** Session: wind-speed threshold for the Hazard Tropical Cyclone Wind card. Not URL-mirrored. */
export const tropicalCycloneWindThresholdAtom = atom<WindThreshold>(
  WIND_THRESHOLD_OPTIONS[0].value,
);

/** Session: area vs percentage for the Hazard Tropical Cyclone Wind card. Not URL-mirrored. */
export const tropicalCycloneWindDisplayModeAtom = atom<WindDisplayMode>(
  WIND_DISPLAY_MODE_OPTIONS[0].id,
);

/** Session controls for the Hazard Tropical Cyclone Wind card. Cards should use this hook. */
export function useTropicalCycloneWindLayerControls() {
  const returnPeriod = useAtomValue(tropicalCycloneWindReturnPeriodAtom);
  const setReturnPeriod = useSetAtom(tropicalCycloneWindReturnPeriodAtom);
  const threshold = useAtomValue(tropicalCycloneWindThresholdAtom);
  const setThreshold = useSetAtom(tropicalCycloneWindThresholdAtom);
  const displayMode = useAtomValue(tropicalCycloneWindDisplayModeAtom);
  const setDisplayMode = useSetAtom(tropicalCycloneWindDisplayModeAtom);

  return useMemo(
    () => ({
      returnPeriod,
      setReturnPeriod,
      threshold,
      setThreshold,
      displayMode,
      setDisplayMode,
    }),
    [displayMode, returnPeriod, setDisplayMode, setReturnPeriod, setThreshold, threshold],
  );
}
