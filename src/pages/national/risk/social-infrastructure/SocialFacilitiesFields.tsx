import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  FLOOD_SCENARIO_LABEL,
  FLOOD_SCENARIO_OPTIONS,
  type FloodReturnPeriod,
} from '@/pages/national/risk/flood-return-period/floodReturnPeriod';
import {
  DAMAGE_THRESHOLD_INFO,
  DAMAGE_THRESHOLD_LABEL,
  DAMAGE_THRESHOLD_OPTIONS,
  FLOOD_SCENARIO_INFO,
  SOCIAL_FACILITY_METRIC_INFO,
  SOCIAL_FACILITY_METRIC_LABEL,
  SOCIAL_FACILITY_METRIC_OPTIONS,
  SOCIAL_FACILITY_TYPE_INFO,
  type DamageThreshold,
  type SocialFacilityMetric,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import {
  FACILITY_TYPE_LABEL,
  FACILITY_TYPE_OPTIONS,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';

/**
 * Facility type and metric, plus flood scenario and damage threshold when
 * the metric is Damaged Facility Count (the EAD metric has no scenario or
 * threshold). Hidden scenario / threshold selections are kept in session.
 * Facility type and flood scenario live in the shared Social Infrastructure
 * scenario atoms (also read by Disrupted Access); metric and threshold are
 * Facilities-only. Shared by the drawer `SocialFacilitiesCard` and the
 * Overview `SocialFacilitiesControlsPanel`; both bind the same jotai atoms via
 * `useSocialInfrastructureScenarioControls` and
 * `useSocialFacilitiesLayerControls`.
 */
export function SocialFacilitiesFields({
  facilityType,
  onFacilityTypeChange,
  floodScenario,
  onFloodScenarioChange,
  metric,
  onMetricChange,
  damageThreshold,
  onDamageThresholdChange,
}: {
  facilityType: FacilityType;
  onFacilityTypeChange: (facilityType: FacilityType) => void;
  floodScenario: FloodReturnPeriod;
  onFloodScenarioChange: (floodScenario: FloodReturnPeriod) => void;
  metric: SocialFacilityMetric;
  onMetricChange: (metric: SocialFacilityMetric) => void;
  damageThreshold: DamageThreshold;
  onDamageThresholdChange: (damageThreshold: DamageThreshold) => void;
}) {
  const showDamageScenario = metric === 'count_rp_threshold';

  return (
    <>
      <SegmentedControlField
        label={FACILITY_TYPE_LABEL}
        info={SOCIAL_FACILITY_TYPE_INFO}
        ariaLabel={FACILITY_TYPE_LABEL}
        options={FACILITY_TYPE_OPTIONS}
        value={facilityType}
        onValueChange={onFacilityTypeChange}
      />
      <SegmentedControlField
        label={SOCIAL_FACILITY_METRIC_LABEL}
        info={SOCIAL_FACILITY_METRIC_INFO}
        ariaLabel={SOCIAL_FACILITY_METRIC_LABEL}
        options={SOCIAL_FACILITY_METRIC_OPTIONS}
        value={metric}
        onValueChange={onMetricChange}
      />
      {showDamageScenario ? (
        <>
          <SelectField
            label={FLOOD_SCENARIO_LABEL}
            info={FLOOD_SCENARIO_INFO}
            options={FLOOD_SCENARIO_OPTIONS}
            value={floodScenario}
            onValueChange={onFloodScenarioChange}
          />
          <SelectField
            label={DAMAGE_THRESHOLD_LABEL}
            info={DAMAGE_THRESHOLD_INFO}
            options={DAMAGE_THRESHOLD_OPTIONS}
            value={damageThreshold}
            onValueChange={onDamageThresholdChange}
          />
        </>
      ) : null}
    </>
  );
}
