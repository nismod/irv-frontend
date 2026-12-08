import type { NationalAdminLevel } from '@/pages/national/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/nationalIso3';

/** TanStack query keys for National fetches used by the stage shell. */
export const nationalQueryKeys = {
  boundaries: (iso3: NationalIso3, level: NationalAdminLevel) =>
    ['national', 'boundaries', iso3, level] as const,
};
