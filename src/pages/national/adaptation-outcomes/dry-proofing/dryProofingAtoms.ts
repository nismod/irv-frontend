import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

/** Session: dry-proofing unit cost in dollars per square metre. Not URL-mirrored. */
export const dryProofingUnitCostAtom = atom<number>(10);

/** Session controls for the Adaptation Outcomes Dry-Proofing card. Cards should use this hook. */
export function useDryProofingLayerControls() {
  const unitCost = useAtomValue(dryProofingUnitCostAtom);
  const setUnitCost = useSetAtom(dryProofingUnitCostAtom);

  return useMemo(
    () => ({
      unitCost,
      setUnitCost,
    }),
    [setUnitCost, unitCost],
  );
}
