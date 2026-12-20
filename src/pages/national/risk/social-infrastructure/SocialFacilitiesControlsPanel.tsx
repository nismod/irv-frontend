import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';
import { useSocialFacilitiesLayerControls } from '@/pages/national/risk/social-infrastructure/socialFacilitiesAtoms';
import { SocialFacilitiesFields } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesFields';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';

/**
 * Overview Facility Damage controls (facility type, metric, and — for Damaged
 * Facility Count — flood scenario and damage threshold). Same jotai atoms as
 * `SocialFacilitiesCard` so Map and Overview stay in sync. Rendered as the
 * first mosaic tile via `SocialFacilitiesFiguresBody` `controls`.
 */
export function SocialFacilitiesControlsPanel() {
  const { facilityType, setFacilityType, floodScenario, setFloodScenario } =
    useSocialInfrastructureScenarioControls();
  const { metric, setMetric, damageThreshold, setDamageThreshold } =
    useSocialFacilitiesLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Facility damage display controls">
      <SocialFacilitiesFields
        facilityType={facilityType}
        onFacilityTypeChange={setFacilityType}
        floodScenario={floodScenario}
        onFloodScenarioChange={setFloodScenario}
        metric={metric}
        onMetricChange={setMetric}
        damageThreshold={damageThreshold}
        onDamageThresholdChange={setDamageThreshold}
      />
    </OverviewFigureControls>
  );
}
