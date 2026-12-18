import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import {
  ADMIN_LEVEL_0_LABEL,
  nationalAdminLevelReadout,
} from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { placeScopeSubtitle } from '@/pages/national/shared/profile/profileBlockTitle';

/**
 * Subtitle for a national or regional profile header.
 * Unpinned: country name and Admin 0. Pinned: the region at the map admin level.
 * Same line in the overview and in the drawer.
 */
export function usePlaceProfileSubtitle(
  iso3: NationalIso3,
  selectedAdmId: string | null,
  regionName?: string | null,
): string {
  const { adminLevel } = useNationalAdminLevel();
  if (selectedAdmId == null) {
    return placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], ADMIN_LEVEL_0_LABEL);
  }
  return placeScopeSubtitle(regionName, nationalAdminLevelReadout(adminLevel));
}
