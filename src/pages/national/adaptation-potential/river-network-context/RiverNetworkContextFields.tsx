import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';

import {
  URBANISATION_CLASS_INFO,
  URBANISATION_CLASS_LABEL,
  URBANISATION_CLASS_OPTIONS,
  type UrbanisationClass,
} from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextCopy';

/**
 * Urbanisation class the rivers flow through. Shared by the drawer
 * `RiverNetworkContextCard` and the Overview
 * `RiverNetworkContextControlsPanel`; both bind the same jotai atom via
 * `useRiverNetworkContextLayerControls`.
 */
export function RiverNetworkContextFields({
  urbanisation,
  onUrbanisationChange,
}: {
  urbanisation: UrbanisationClass;
  onUrbanisationChange: (urbanisation: UrbanisationClass) => void;
}) {
  return (
    <SelectField
      label={URBANISATION_CLASS_LABEL}
      info={URBANISATION_CLASS_INFO}
      options={URBANISATION_CLASS_OPTIONS}
      value={urbanisation}
      onValueChange={onUrbanisationChange}
    />
  );
}
