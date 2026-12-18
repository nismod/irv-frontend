import { FloodDetailPanel } from '@/pages/national/adaptation-potential/flood/FloodDetailPanel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/** Opaque-pane body for Existing Flood Protection. */
export function ExistingFloodProtectionDetailPanel({ iso3 }: { iso3: NationalIso3 }) {
  return <FloodDetailPanel iso3={iso3} card={NATIONAL_LAYER_IDS.existingFloodProtection} />;
}
