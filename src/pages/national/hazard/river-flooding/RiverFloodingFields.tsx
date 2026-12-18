import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';

import {
  RIVER_FLOOD_METRIC_INFO,
  RIVER_FLOOD_METRIC_LABEL,
  RIVER_FLOOD_METRIC_OPTIONS,
  RIVER_FLOOD_RETURN_PERIOD_INFO,
  type RiverFloodMetric,
  type RiverFloodReturnPeriod,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import {
  FLOOD_RETURN_PERIOD_OPTIONS,
  RETURN_PERIOD_LABEL,
} from '@/pages/national/shared/controls/returnPeriod';

/**
 * Return period and flood-metric selects. Shared by the drawer
 * `RiverFloodingCard` and the Overview `RiverFloodingControlsPanel`; both bind
 * the same jotai atoms via `useRiverFloodingLayerControls`.
 */
export function RiverFloodingFields({
  returnPeriod,
  onReturnPeriodChange,
  metric,
  onMetricChange,
}: {
  returnPeriod: RiverFloodReturnPeriod;
  onReturnPeriodChange: (returnPeriod: RiverFloodReturnPeriod) => void;
  metric: RiverFloodMetric;
  onMetricChange: (metric: RiverFloodMetric) => void;
}) {
  return (
    <>
      <SelectField
        label={RETURN_PERIOD_LABEL}
        info={RIVER_FLOOD_RETURN_PERIOD_INFO}
        options={FLOOD_RETURN_PERIOD_OPTIONS}
        value={returnPeriod}
        onValueChange={onReturnPeriodChange}
      />
      <SelectField
        label={RIVER_FLOOD_METRIC_LABEL}
        info={RIVER_FLOOD_METRIC_INFO}
        options={RIVER_FLOOD_METRIC_OPTIONS}
        value={metric}
        onValueChange={onMetricChange}
      />
    </>
  );
}
