import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

/**
 * Urbanisation threshold shared by Flood-Protection and Relocation.
 * Labels are the spec’s option lines. Values are the linked-data ids.
 * The spec names no default; the first option is the initial value.
 */

export type UrbanisationThreshold =
  | 'urban_centre'
  | 'dense_urban'
  | 'semi_dense_urban_area'
  | 'suburban_area'
  | 'rural_settlement'
  | 'low_density_rural'
  | 'remote_area';

export const URBANISATION_THRESHOLD_OPTIONS: SelectOption<UrbanisationThreshold>[] = [
  { value: 'urban_centre', label: 'Urban centre' },
  { value: 'dense_urban', label: 'Dense urban' },
  { value: 'semi_dense_urban_area', label: 'Semi-dense urban area' },
  { value: 'suburban_area', label: 'Suburban area' },
  { value: 'rural_settlement', label: 'Rural settlement' },
  { value: 'low_density_rural', label: 'Low-density rural' },
  { value: 'remote_area', label: 'Remote area' },
];
