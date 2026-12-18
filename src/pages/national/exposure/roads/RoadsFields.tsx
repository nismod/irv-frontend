import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';

import {
  ROAD_CLASS_INFO,
  ROAD_CLASS_LABEL,
  ROAD_CLASS_OPTIONS,
  type RoadClass,
} from '@/pages/national/shared/controls/roadClass';

/**
 * Road-class select. Shared by the drawer `RoadsCard` and the Overview
 * `RoadsControlsPanel`; both bind the same jotai atom via
 * `useRoadsLayerControls`.
 */
export function RoadsFields({
  roadClass,
  onRoadClassChange,
}: {
  roadClass: RoadClass;
  onRoadClassChange: (roadClass: RoadClass) => void;
}) {
  return (
    <SelectField
      label={ROAD_CLASS_LABEL}
      info={ROAD_CLASS_INFO}
      options={ROAD_CLASS_OPTIONS}
      value={roadClass}
      onValueChange={onRoadClassChange}
    />
  );
}
