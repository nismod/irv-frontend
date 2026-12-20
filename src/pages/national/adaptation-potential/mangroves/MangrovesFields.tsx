import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';

import type { AdaptationMetric } from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import { AdaptationMetricFields } from '@/pages/national/adaptation-potential/adaptation-metric/AdaptationMetricFields';
import type { ImplementationApproach } from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import {
  RESTORATION_APPROACH_INFO,
  RESTORATION_APPROACH_LABEL,
  SHORELINE_CONDITION_INFO,
  SHORELINE_CONDITION_LABEL,
  SHORELINE_CONDITION_OPTIONS,
  type ShorelineCondition,
} from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';

/**
 * Shoreline condition, metric, and (while Metric is Cost) restoration
 * approach. Shared by the drawer `MangrovesCard` and the Overview
 * `MangrovesControlsPanel`; both bind the same jotai atoms via
 * `useMangrovesLayerControls`.
 */
export function MangrovesFields({
  shoreline,
  onShorelineChange,
  metric,
  onMetricChange,
  approach,
  onApproachChange,
}: {
  shoreline: ShorelineCondition;
  onShorelineChange: (shoreline: ShorelineCondition) => void;
  metric: AdaptationMetric;
  onMetricChange: (metric: AdaptationMetric) => void;
  approach: ImplementationApproach;
  onApproachChange: (approach: ImplementationApproach) => void;
}) {
  return (
    <>
      <SelectField
        label={SHORELINE_CONDITION_LABEL}
        info={SHORELINE_CONDITION_INFO}
        options={SHORELINE_CONDITION_OPTIONS}
        value={shoreline}
        onValueChange={onShorelineChange}
      />
      <AdaptationMetricFields
        metric={metric}
        onMetricChange={onMetricChange}
        approachLabel={RESTORATION_APPROACH_LABEL}
        approachInfo={RESTORATION_APPROACH_INFO}
        approach={approach}
        onApproachChange={onApproachChange}
      />
    </>
  );
}
