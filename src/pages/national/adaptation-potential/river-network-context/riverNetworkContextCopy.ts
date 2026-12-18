import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

/** The spec names no default; the first option is the initial value. */
export const RIVER_NETWORK_CONTEXT_TITLE = 'River Network Context';

export const RIVER_NETWORK_CONTEXT_DESCRIPTION =
  'The length of large rivers (upstream drainage area >500 km2) within each subnational area and how the river network intersects with different urbanisation classes. These indicators provide context for where river flood protection may be most relevant.';

export const URBANISATION_CLASS_LABEL = 'Urbanisation Class';

export const URBANISATION_CLASS_INFO = 'Select the urbanisation class through which rivers flow.';

export type UrbanisationClass = 'total' | 'rural' | 'town' | 'city';

export const URBANISATION_CLASS_OPTIONS: SelectOption<UrbanisationClass>[] = [
  { value: 'total', label: 'All' },
  { value: 'rural', label: 'Rural' },
  { value: 'town', label: 'Town' },
  { value: 'city', label: 'City' },
];
