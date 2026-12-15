import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';

import type { AdaptationMetric } from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import { AdaptationMetricFields } from '@/pages/national/adaptation-potential/adaptation-metric/AdaptationMetricFields';
import {
  PLANTING_APPROACH_INFO,
  PLANTING_APPROACH_LABEL,
  type ImplementationApproach,
} from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import {
  LAND_USE_INFO,
  LAND_USE_LABEL,
  LAND_USE_OPTIONS,
  type LandUse,
} from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';

/**
 * Land-use class, metric, and (while Metric is Cost) planting approach.
 * Shared by the drawer `SlopeVegetationCard` and the Overview
 * `SlopeVegetationControlsPanel`; both bind the same jotai atoms via
 * `useSlopeVegetationLayerControls`.
 */
export function SlopeVegetationFields({
  landUse,
  onLandUseChange,
  metric,
  onMetricChange,
  approach,
  onApproachChange,
}: {
  landUse: LandUse;
  onLandUseChange: (landUse: LandUse) => void;
  metric: AdaptationMetric;
  onMetricChange: (metric: AdaptationMetric) => void;
  approach: ImplementationApproach;
  onApproachChange: (approach: ImplementationApproach) => void;
}) {
  return (
    <>
      <SelectField
        label={LAND_USE_LABEL}
        info={LAND_USE_INFO}
        options={LAND_USE_OPTIONS}
        value={landUse}
        onValueChange={onLandUseChange}
      />
      <AdaptationMetricFields
        metric={metric}
        onMetricChange={onMetricChange}
        approachLabel={PLANTING_APPROACH_LABEL}
        approachInfo={PLANTING_APPROACH_INFO}
        approach={approach}
        onApproachChange={onApproachChange}
      />
    </>
  );
}
