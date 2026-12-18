import { NbsDetailPanel } from '@/pages/national/adaptation-potential/nbs/NbsDetailPanel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/** Opaque-pane body for Mangroves. */
export function MangrovesDetailPanel({ iso3 }: { iso3: NationalIso3 }) {
  return <NbsDetailPanel iso3={iso3} card={NATIONAL_LAYER_IDS.mangroves} />;
}
