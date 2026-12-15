import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  ADAPTATION_METRIC_INFO,
  ADAPTATION_METRIC_LABEL,
  ADAPTATION_METRIC_OPTIONS,
  type AdaptationMetric,
} from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import {
  IMPLEMENTATION_APPROACH_OPTIONS,
  type ImplementationApproach,
} from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';

/** Metric select, plus the cost approach toggle while Metric is Cost. */
export function AdaptationMetricFields({
  metric,
  onMetricChange,
  approachLabel,
  approachInfo,
  approach,
  onApproachChange,
}: {
  metric: AdaptationMetric;
  onMetricChange: (metric: AdaptationMetric) => void;
  approachLabel: string;
  approachInfo: string;
  approach: ImplementationApproach;
  onApproachChange: (approach: ImplementationApproach) => void;
}) {
  return (
    <>
      <SelectField
        label={ADAPTATION_METRIC_LABEL}
        info={ADAPTATION_METRIC_INFO}
        options={ADAPTATION_METRIC_OPTIONS}
        value={metric}
        onValueChange={onMetricChange}
      />
      {metric === 'implementation_cost' ? (
        <SegmentedControlField
          label={approachLabel}
          info={approachInfo}
          ariaLabel={approachLabel}
          options={IMPLEMENTATION_APPROACH_OPTIONS}
          value={approach}
          onValueChange={onApproachChange}
        />
      ) : null}
    </>
  );
}
