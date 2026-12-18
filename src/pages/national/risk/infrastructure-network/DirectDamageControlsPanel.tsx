import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';
import { useDirectDamageLayerControls } from '@/pages/national/risk/infrastructure-network/directDamageAtoms';
import { DirectDamageFields } from '@/pages/national/risk/infrastructure-network/DirectDamageFields';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';

/**
 * Overview Direct Damage controls (hazard, infrastructure type, and road class
 * for roads). Same jotai atoms as `DirectDamageCard` so Map and Overview stay
 * in sync. Rendered as the first mosaic tile via `DirectDamageFiguresBody`
 * `controls`.
 */
export function DirectDamageControlsPanel() {
  const { hazard, setHazard, infrastructureType, setInfrastructureType } =
    useInfrastructureNetworkRiskControls();
  const { roadClass, setRoadClass } = useDirectDamageLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Direct damage display controls">
      <DirectDamageFields
        hazard={hazard}
        onHazardChange={setHazard}
        infrastructureType={infrastructureType}
        onInfrastructureTypeChange={setInfrastructureType}
        roadClass={roadClass}
        onRoadClassChange={setRoadClass}
      />
    </OverviewFigureControls>
  );
}
