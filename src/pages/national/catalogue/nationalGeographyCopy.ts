import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

import type {
  NationalAdminLevel,
  NationalAdminLevelOptionId,
} from '@/pages/national/catalogue/nationalAdminLevel';

/** Field chrome for country + admin grain. */
export const COUNTRY_LABEL = 'Country';

export const ADMIN_LEVEL_LABEL = 'Region Level';

export const ADMIN_LEVEL_1_LABEL = 'Admin 1';

export const ADMIN_LEVEL_2_LABEL = 'Admin 2';

/** Country profile grain. The map control only offers Admin 1 and Admin 2. */
export const ADMIN_LEVEL_0_LABEL = 'Admin 0';

export const NATIONAL_ADMIN_LEVEL_OPTIONS: SegmentedControlOption<NationalAdminLevelOptionId>[] = [
  { id: '1', label: ADMIN_LEVEL_1_LABEL },
  { id: '2', label: ADMIN_LEVEL_2_LABEL },
];

export function nationalAdminLevelReadout(level: NationalAdminLevel): string {
  return level === 2 ? ADMIN_LEVEL_2_LABEL : ADMIN_LEVEL_1_LABEL;
}
