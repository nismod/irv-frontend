import { OutcomeDetailPanel } from '@/pages/national/adaptation-outcomes/shared/OutcomeDetailPanel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/** Opaque-pane body for Adaptation Outcomes flood protection. */
export function FloodProtectionDetailPanel({ iso3 }: { iso3: NationalIso3 }) {
  return <OutcomeDetailPanel iso3={iso3} card={NATIONAL_LAYER_IDS.floodProtection} />;
}
