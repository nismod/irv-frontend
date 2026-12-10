import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  RISK_ACCESSIBILITY_DISRUPTION_INFO,
  RISK_ACCESSIBILITY_DISRUPTION_LABEL,
  RISK_ACCESSIBILITY_DISRUPTION_OPTIONS,
  RISK_ACCESSIBILITY_FACILITY_TYPE_INFO,
  RISK_ACCESSIBILITY_MEASURE_INFO,
  RISK_ACCESSIBILITY_MEASURE_LABEL,
  RISK_ACCESSIBILITY_MEASURE_OPTIONS,
  RISK_ACCESSIBILITY_POPULATION_GROUP_INFO,
  type RiskAccessibilityDisruptionType,
  type RiskAccessibilityMeasure,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import {
  DEMOGRAPHIC_GROUP_LABEL,
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';
import {
  FACILITY_TYPE_LABEL,
  FACILITY_TYPE_OPTIONS,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';
import {
  TRAVEL_MODE_INFO,
  TRAVEL_MODE_LABEL,
  TRAVEL_MODE_OPTIONS,
  type TravelMode,
} from '@/pages/national/shared/controls/travelMode';

/**
 * Facility type, travel mode, population group, disruption type, and — unless
 * disruption is Isolated — measure (people vs travel-time increase; Isolated
 * has no published travel-time row, and the disruption atom clamps measure to
 * people). Facility type is shared with Facility Damage; the rest are
 * Accessibility-only. Shared by the drawer `RiskAccessibilityCard` and the
 * Overview `RiskAccessibilityControlsPanel`; both bind the same jotai atoms
 * via `useSocialInfrastructureScenarioControls` and
 * `useRiskAccessibilityLayerControls`.
 */
export function RiskAccessibilityFields({
  facilityType,
  onFacilityTypeChange,
  travelMode,
  onTravelModeChange,
  populationGroup,
  onPopulationGroupChange,
  disruptionType,
  onDisruptionTypeChange,
  measure,
  onMeasureChange,
}: {
  facilityType: FacilityType;
  onFacilityTypeChange: (facilityType: FacilityType) => void;
  travelMode: TravelMode;
  onTravelModeChange: (travelMode: TravelMode) => void;
  populationGroup: DemographicGroup;
  onPopulationGroupChange: (populationGroup: DemographicGroup) => void;
  disruptionType: RiskAccessibilityDisruptionType;
  onDisruptionTypeChange: (disruptionType: RiskAccessibilityDisruptionType) => void;
  measure: RiskAccessibilityMeasure;
  onMeasureChange: (measure: RiskAccessibilityMeasure) => void;
}) {
  const showMeasure = disruptionType !== 'isolated';

  return (
    <>
      <SegmentedControlField
        label={FACILITY_TYPE_LABEL}
        info={RISK_ACCESSIBILITY_FACILITY_TYPE_INFO}
        ariaLabel={FACILITY_TYPE_LABEL}
        options={FACILITY_TYPE_OPTIONS}
        value={facilityType}
        onValueChange={onFacilityTypeChange}
      />
      <SegmentedControlField
        label={TRAVEL_MODE_LABEL}
        info={TRAVEL_MODE_INFO}
        ariaLabel={TRAVEL_MODE_LABEL}
        options={TRAVEL_MODE_OPTIONS}
        value={travelMode}
        onValueChange={onTravelModeChange}
      />
      <SelectField
        label={DEMOGRAPHIC_GROUP_LABEL}
        info={RISK_ACCESSIBILITY_POPULATION_GROUP_INFO}
        options={DEMOGRAPHIC_GROUP_OPTIONS}
        value={populationGroup}
        onValueChange={onPopulationGroupChange}
      />
      <SelectField
        label={RISK_ACCESSIBILITY_DISRUPTION_LABEL}
        info={RISK_ACCESSIBILITY_DISRUPTION_INFO}
        options={RISK_ACCESSIBILITY_DISRUPTION_OPTIONS}
        value={disruptionType}
        onValueChange={onDisruptionTypeChange}
      />
      {showMeasure ? (
        <SegmentedControlField
          label={RISK_ACCESSIBILITY_MEASURE_LABEL}
          info={RISK_ACCESSIBILITY_MEASURE_INFO}
          ariaLabel={RISK_ACCESSIBILITY_MEASURE_LABEL}
          options={RISK_ACCESSIBILITY_MEASURE_OPTIONS}
          value={measure}
          onValueChange={onMeasureChange}
        />
      ) : null}
    </>
  );
}
