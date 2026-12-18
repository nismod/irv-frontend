import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';

/**
 * Profile path ``adm_id``: country totals use the uppercase ISO3 (ADM0 row);
 * a pin uses the geography feature id as-is.
 */
export function profileAdmId(iso3: NationalIso3, selectedAdmId: string | null): string {
  return selectedAdmId ?? iso3.toUpperCase();
}
