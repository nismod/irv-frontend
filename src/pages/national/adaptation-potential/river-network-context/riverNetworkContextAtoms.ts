import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  URBANISATION_CLASS_OPTIONS,
  type UrbanisationClass,
} from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextCopy';

/** Session: urbanisation class for the Adaptation Potential River Network Context card. Not URL-mirrored. */
export const riverNetworkContextUrbanisationAtom = atom<UrbanisationClass>(
  URBANISATION_CLASS_OPTIONS[0].value,
);

/** Session controls for the Adaptation Potential River Network Context card. Cards should use this hook. */
export function useRiverNetworkContextLayerControls() {
  const urbanisation = useAtomValue(riverNetworkContextUrbanisationAtom);
  const setUrbanisation = useSetAtom(riverNetworkContextUrbanisationAtom);

  return useMemo(
    () => ({
      urbanisation,
      setUrbanisation,
    }),
    [setUrbanisation, urbanisation],
  );
}
