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
  LAND_USE_OPTIONS,
  type LandUse,
} from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';

/** Session: land-use category for the Adaptation Potential Slope Vegetation card. Not URL-mirrored. */
export const slopeVegetationLandUseAtom = atom<LandUse>(LAND_USE_OPTIONS[0].value);

/** Session: metric for Slope Vegetation. Not URL-mirrored. */
export const slopeVegetationMetricAtom = atom<AdaptationMetric>(ADAPTATION_METRIC_OPTIONS[0].value);

/** Session: planting approach for Slope Vegetation. Not URL-mirrored. */
export const slopeVegetationApproachAtom = atom<ImplementationApproach>(
  IMPLEMENTATION_APPROACH_OPTIONS[0].id,
);

/** Session controls for the Adaptation Potential Slope Vegetation card. Cards should use this hook. */
export function useSlopeVegetationLayerControls() {
  const landUse = useAtomValue(slopeVegetationLandUseAtom);
  const setLandUse = useSetAtom(slopeVegetationLandUseAtom);
  const metric = useAtomValue(slopeVegetationMetricAtom);
  const setMetric = useSetAtom(slopeVegetationMetricAtom);
  const approach = useAtomValue(slopeVegetationApproachAtom);
  const setApproach = useSetAtom(slopeVegetationApproachAtom);

  return useMemo(
    () => ({
      landUse,
      setLandUse,
      metric,
      setMetric,
      approach,
      setApproach,
    }),
    [approach, landUse, metric, setApproach, setLandUse, setMetric],
  );
}
