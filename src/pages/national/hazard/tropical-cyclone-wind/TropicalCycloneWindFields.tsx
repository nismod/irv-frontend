import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  WIND_DISPLAY_MODE_INFO,
  WIND_DISPLAY_MODE_LABEL,
  WIND_DISPLAY_MODE_OPTIONS,
  WIND_RETURN_PERIOD_INFO,
  WIND_THRESHOLD_INFO,
  WIND_THRESHOLD_LABEL,
  WIND_THRESHOLD_OPTIONS,
  type WindDisplayMode,
  type WindReturnPeriod,
  type WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import {
  RETURN_PERIOD_LABEL,
  WIND_RETURN_PERIOD_OPTIONS,
} from '@/pages/national/shared/controls/returnPeriod';

/**
 * Return period, wind-speed threshold, and area / percentage controls.
 * Shared by the drawer `TropicalCycloneWindCard` and the Overview
 * `TropicalCycloneWindControlsPanel`; both bind the same jotai atoms via
 * `useTropicalCycloneWindLayerControls`.
 */
export function TropicalCycloneWindFields({
  returnPeriod,
  onReturnPeriodChange,
  threshold,
  onThresholdChange,
  displayMode,
  onDisplayModeChange,
}: {
  returnPeriod: WindReturnPeriod;
  onReturnPeriodChange: (returnPeriod: WindReturnPeriod) => void;
  threshold: WindThreshold;
  onThresholdChange: (threshold: WindThreshold) => void;
  displayMode: WindDisplayMode;
  onDisplayModeChange: (displayMode: WindDisplayMode) => void;
}) {
  return (
    <>
      <SelectField
        label={RETURN_PERIOD_LABEL}
        info={WIND_RETURN_PERIOD_INFO}
        options={WIND_RETURN_PERIOD_OPTIONS}
        value={returnPeriod}
        onValueChange={onReturnPeriodChange}
      />
      <SelectField
        label={WIND_THRESHOLD_LABEL}
        info={WIND_THRESHOLD_INFO}
        options={WIND_THRESHOLD_OPTIONS}
        value={threshold}
        onValueChange={onThresholdChange}
      />
      <SegmentedControlField
        label={WIND_DISPLAY_MODE_LABEL}
        info={WIND_DISPLAY_MODE_INFO}
        ariaLabel={WIND_DISPLAY_MODE_LABEL}
        options={WIND_DISPLAY_MODE_OPTIONS}
        value={displayMode}
        onValueChange={onDisplayModeChange}
      />
    </>
  );
}
