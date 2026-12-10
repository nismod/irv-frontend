import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  INFRASTRUCTURE_TYPE_INFO,
  INFRASTRUCTURE_TYPE_LABEL,
  INFRASTRUCTURE_TYPE_OPTIONS,
  infrastructureTypesForHazard,
  NETWORK_HAZARD_INFO,
  NETWORK_HAZARD_LABEL,
  NETWORK_HAZARD_OPTIONS,
  type InfrastructureType,
  type NetworkHazard,
} from '@/pages/national/risk/infrastructure-network/infrastructureType';
import {
  ROAD_CLASS_INFO,
  ROAD_CLASS_LABEL,
  ROAD_CLASS_OPTIONS,
  type RoadClass,
} from '@/pages/national/shared/controls/roadClass';

/**
 * Hazard, infrastructure type (limited to the types the chosen hazard
 * covers), and road class when the type is road. Hazard and infrastructure
 * type are shared with Indirect Impacts (the setters keep the pair
 * consistent); road class is Direct Damage only and its hidden selection is
 * kept in session. Shared by the drawer `DirectDamageCard` and the Overview
 * `DirectDamageControlsPanel`; both bind the same jotai atoms via
 * `useInfrastructureNetworkRiskControls` and `useDirectDamageLayerControls`.
 */
export function DirectDamageFields({
  hazard,
  onHazardChange,
  infrastructureType,
  onInfrastructureTypeChange,
  roadClass,
  onRoadClassChange,
}: {
  hazard: NetworkHazard;
  onHazardChange: (hazard: NetworkHazard) => void;
  infrastructureType: InfrastructureType;
  onInfrastructureTypeChange: (infrastructureType: InfrastructureType) => void;
  roadClass: RoadClass;
  onRoadClassChange: (roadClass: RoadClass) => void;
}) {
  const allowedTypes = infrastructureTypesForHazard(hazard);
  const infrastructureTypeOptions = INFRASTRUCTURE_TYPE_OPTIONS.filter((option) =>
    allowedTypes.includes(option.value),
  );

  return (
    <>
      <SegmentedControlField
        label={NETWORK_HAZARD_LABEL}
        info={NETWORK_HAZARD_INFO}
        ariaLabel={NETWORK_HAZARD_LABEL}
        options={NETWORK_HAZARD_OPTIONS}
        value={hazard}
        onValueChange={onHazardChange}
      />
      <SelectField
        label={INFRASTRUCTURE_TYPE_LABEL}
        info={INFRASTRUCTURE_TYPE_INFO}
        options={infrastructureTypeOptions}
        value={infrastructureType}
        onValueChange={onInfrastructureTypeChange}
      />
      {infrastructureType === 'road' ? (
        <SelectField
          label={ROAD_CLASS_LABEL}
          info={ROAD_CLASS_INFO}
          options={ROAD_CLASS_OPTIONS}
          value={roadClass}
          onValueChange={onRoadClassChange}
        />
      ) : null}
    </>
  );
}
