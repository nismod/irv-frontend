import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import type { FloodProtectionCost } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionCopy';
import {
  URBANISATION_THRESHOLD_OPTIONS,
  type UrbanisationThreshold,
} from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';
import {
  DESIGN_FLOOD_YEARS,
  type DesignFlood,
} from '@/pages/national/shared/controls/returnPeriod';

/** Session: urbanisation threshold for Flood-Protection. Not URL-mirrored. */
export const floodProtectionUrbanisationAtom = atom<UrbanisationThreshold>(
  URBANISATION_THRESHOLD_OPTIONS[0].value,
);

/** Session: design flood standard for Flood-Protection. Not URL-mirrored. */
export const floodProtectionDesignFloodAtom = atom<DesignFlood>(DESIGN_FLOOD_YEARS[0]);

/** Session: cost bound for Flood-Protection. Not URL-mirrored. */
export const floodProtectionCostAtom = atom<FloodProtectionCost>('central');

/** Session controls for the Adaptation Outcomes Flood-Protection card. Cards should use this hook. */
export function useFloodProtectionLayerControls() {
  const urbanisation = useAtomValue(floodProtectionUrbanisationAtom);
  const setUrbanisation = useSetAtom(floodProtectionUrbanisationAtom);
  const designFlood = useAtomValue(floodProtectionDesignFloodAtom);
  const setDesignFlood = useSetAtom(floodProtectionDesignFloodAtom);
  const cost = useAtomValue(floodProtectionCostAtom);
  const setCost = useSetAtom(floodProtectionCostAtom);

  return useMemo(
    () => ({
      urbanisation,
      setUrbanisation,
      designFlood,
      setDesignFlood,
      cost,
      setCost,
    }),
    [cost, designFlood, setCost, setDesignFlood, setUrbanisation, urbanisation],
  );
}
