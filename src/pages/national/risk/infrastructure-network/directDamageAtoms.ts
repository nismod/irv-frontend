import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import { ROAD_CLASS_OPTIONS, type RoadClass } from '@/pages/national/shared/controls/roadClass';

/** Session: road class for the Risk Direct Damage card. Not URL-mirrored. */
export const directDamageRoadClassAtom = atom<RoadClass>(ROAD_CLASS_OPTIONS[0].value);

/** Session controls for the Risk Direct Damage card. Cards should use this hook. */
export function useDirectDamageLayerControls() {
  const roadClass = useAtomValue(directDamageRoadClassAtom);
  const setRoadClass = useSetAtom(directDamageRoadClassAtom);

  return useMemo(
    () => ({
      roadClass,
      setRoadClass,
    }),
    [roadClass, setRoadClass],
  );
}
