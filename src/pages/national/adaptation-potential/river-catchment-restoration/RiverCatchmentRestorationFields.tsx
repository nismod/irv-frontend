import type { AdaptationMetric } from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import { AdaptationMetricFields } from '@/pages/national/adaptation-potential/adaptation-metric/AdaptationMetricFields';
import {
  PLANTING_APPROACH_INFO,
  PLANTING_APPROACH_LABEL,
  type ImplementationApproach,
} from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';

/**
 * Metric and (while Metric is Cost) planting approach — catchments have no
 * class dimension. Shared by the drawer `RiverCatchmentRestorationCard` and
 * the Overview `RiverCatchmentRestorationControlsPanel`; both bind the same
 * jotai atoms via `useRiverCatchmentRestorationLayerControls`.
 */
export function RiverCatchmentRestorationFields({
  metric,
  onMetricChange,
  approach,
  onApproachChange,
}: {
  metric: AdaptationMetric;
  onMetricChange: (metric: AdaptationMetric) => void;
  approach: ImplementationApproach;
  onApproachChange: (approach: ImplementationApproach) => void;
}) {
  return (
    <AdaptationMetricFields
      metric={metric}
      onMetricChange={onMetricChange}
      approachLabel={PLANTING_APPROACH_LABEL}
      approachInfo={PLANTING_APPROACH_INFO}
      approach={approach}
      onApproachChange={onApproachChange}
    />
  );
}
