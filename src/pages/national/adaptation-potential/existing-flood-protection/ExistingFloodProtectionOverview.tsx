import { FloodFiguresBody } from '@/pages/national/adaptation-potential/flood/FloodFiguresBody';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * Country Existing Flood Protection: Top 10 with National (Admin 0)
 * Protection Standard as the ranking figure. No controls panel — the Card has
 * no expandable fields — and no profile tile; peers live on the bars.
 */
export function ExistingFloodProtectionOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <FloodFiguresBody iso3={iso3} card={NATIONAL_LAYER_IDS.existingFloodProtection} />;
}
