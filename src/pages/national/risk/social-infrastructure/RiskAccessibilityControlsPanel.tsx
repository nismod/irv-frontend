import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';
import { useRiskAccessibilityLayerControls } from '@/pages/national/risk/social-infrastructure/riskAccessibilityAtoms';
import { RiskAccessibilityFields } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityFields';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';

/**
 * Overview Disrupted Access controls (facility type, travel mode, population
 * group, disruption type, and measure). Same jotai atoms as
 * `RiskAccessibilityCard` so Map and Overview stay in sync. Rendered as the
 * first mosaic tile via `RiskAccessibilityFiguresBody` `controls`.
 */
export function RiskAccessibilityControlsPanel() {
  const { facilityType, setFacilityType } = useSocialInfrastructureScenarioControls();
  const {
    travelMode,
    setTravelMode,
    populationGroup,
    setPopulationGroup,
    disruptionType,
    setDisruptionType,
    measure,
    setMeasure,
  } = useRiskAccessibilityLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Disrupted access display controls">
      <RiskAccessibilityFields
        facilityType={facilityType}
        onFacilityTypeChange={setFacilityType}
        travelMode={travelMode}
        onTravelModeChange={setTravelMode}
        populationGroup={populationGroup}
        onPopulationGroupChange={setPopulationGroup}
        disruptionType={disruptionType}
        onDisruptionTypeChange={setDisruptionType}
        measure={measure}
        onMeasureChange={setMeasure}
      />
    </OverviewFigureControls>
  );
}
