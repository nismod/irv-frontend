import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  URBANISATION_THRESHOLD_OPTIONS,
  type UrbanisationThreshold,
} from '@/pages/national/adaptation-outcomes/urbanisation-threshold/urbanisationThreshold';

/** Session: urbanisation threshold for Relocation. Not URL-mirrored. */
export const relocationUrbanisationAtom = atom<UrbanisationThreshold>(
  URBANISATION_THRESHOLD_OPTIONS[0].value,
);

/** Session: cost multiplier for Relocation. Not URL-mirrored. */
export const relocationCostMultiplierAtom = atom<number>(2);

/** Session controls for the Adaptation Outcomes Relocation card. Cards should use this hook. */
export function useRelocationLayerControls() {
  const urbanisation = useAtomValue(relocationUrbanisationAtom);
  const setUrbanisation = useSetAtom(relocationUrbanisationAtom);
  const costMultiplier = useAtomValue(relocationCostMultiplierAtom);
  const setCostMultiplier = useSetAtom(relocationCostMultiplierAtom);

  return useMemo(
    () => ({
      urbanisation,
      setUrbanisation,
      costMultiplier,
      setCostMultiplier,
    }),
    [costMultiplier, setCostMultiplier, setUrbanisation, urbanisation],
  );
}
