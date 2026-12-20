import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

/**
 * Sidebar card and pane header. The chart title names the metric.
 * Does not repeat the dropdown (`Area`, `Cost`).
 */
export const SLOPE_VEGETATION_TITLE = 'Slope Vegetation Potential';

export const SLOPE_VEGETATION_DESCRIPTION =
  'Potential areas for tree planting that could help stabilise slopes and reduce landslide risk. Opportunities are distinguished by existing land cover, including cropland, other vegetated land, and bare ground.';

export const LAND_USE_LABEL = 'Land-Use Category';

export const LAND_USE_INFO = 'Select the existing land-use category.';

export type LandUse = 'total' | 'other' | 'crops' | 'bare_ground';

/** The spec names no default; the first option is the initial value. */
export const LAND_USE_OPTIONS: SelectOption<LandUse>[] = [
  { value: 'total', label: 'All' },
  { value: 'other', label: 'Other Land' },
  { value: 'crops', label: 'Cropland' },
  { value: 'bare_ground', label: 'Bare Ground' },
];
