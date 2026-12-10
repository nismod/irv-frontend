import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';
import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

/**
 * Hazard and infrastructure type shared by Direct Damage and Indirect Impacts.
 * Hazard is a two-option segmented field on Direct Damage; both cards share the
 * selected value. Labels are the spec’s option lines. Values are the linked-data
 * ids. The spec names no default; the first option is the initial value.
 */

export type NetworkHazard = 'river_flood' | 'tropical_cyclone';

export const NETWORK_HAZARD_LABEL = 'Hazard';

/** Display strings for hazard ids — keep string-typed for copy helpers. */
export const NETWORK_HAZARD_LABELS: Record<NetworkHazard, string> = {
  river_flood: 'Flooding',
  tropical_cyclone: 'Tropical Cyclones',
};

export const NETWORK_HAZARD_OPTIONS: SegmentedControlOption<NetworkHazard>[] = [
  { id: 'river_flood', label: NETWORK_HAZARD_LABELS.river_flood },
  { id: 'tropical_cyclone', label: NETWORK_HAZARD_LABELS.tropical_cyclone },
];

export const NETWORK_HAZARD_INFO = 'Select the hazard used to estimate direct damage.';

export const INFRASTRUCTURE_TYPE_LABEL = 'Infrastructure Type';

export const INFRASTRUCTURE_TYPE_INFO = 'Select the infrastructure type to display.';

export type InfrastructureType = 'road' | 'rail' | 'power';

export const INFRASTRUCTURE_TYPE_OPTIONS: SelectOption<InfrastructureType>[] = [
  { value: 'road', label: 'Roads' },
  { value: 'rail', label: 'Rail' },
  { value: 'power', label: 'Power' },
];

/** Roads and rail — Flooding Direct Damage comparison chart and card filter. */
export const FLOODING_INFRASTRUCTURE_TYPES = [
  'road',
  'rail',
] as const satisfies readonly InfrastructureType[];

/** Power only — Tropical Cyclones Direct Damage. */
export const CYCLONE_INFRASTRUCTURE_TYPES = [
  'power',
] as const satisfies readonly InfrastructureType[];

/** Flooding covers roads and rail. Tropical cyclones cover power. */
export function infrastructureTypesForHazard(hazard: NetworkHazard): readonly InfrastructureType[] {
  return hazard === 'tropical_cyclone'
    ? CYCLONE_INFRASTRUCTURE_TYPES
    : FLOODING_INFRASTRUCTURE_TYPES;
}

/** Power belongs to tropical cyclones. Roads and rail belong to flooding. */
export function hazardForInfrastructureType(type: InfrastructureType): NetworkHazard {
  return type === 'power' ? 'tropical_cyclone' : 'river_flood';
}
