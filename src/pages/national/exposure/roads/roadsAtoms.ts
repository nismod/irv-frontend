import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import { ROAD_CLASS_OPTIONS, type RoadClass } from '@/pages/national/shared/controls/roadClass';

/** Session: road class for the Exposure Roads card. Not URL-mirrored. */
export const roadsClassAtom = atom<RoadClass>(ROAD_CLASS_OPTIONS[0].value);

/** Session controls for the Exposure Roads card. Cards should use this hook. */
export function useRoadsLayerControls() {
  const roadClass = useAtomValue(roadsClassAtom);
  const setRoadClass = useSetAtom(roadsClassAtom);

  return useMemo(
    () => ({
      roadClass,
      setRoadClass,
    }),
    [roadClass, setRoadClass],
  );
}
