import { NbsFiguresBody } from '@/pages/national/adaptation-potential/nbs/NbsFiguresBody';
import { RiverCatchmentRestorationControlsPanel } from '@/pages/national/adaptation-potential/river-catchment-restoration/RiverCatchmentRestorationControlsPanel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * Country River Catchment Restoration: controls as the first masonry tile
 * (metric, approach), scoreboard, Cost-by-Approach chart, and Top 10. Same
 * chart nodes as the detail pane (ranking window from NationalFigureScope).
 */
export function RiverCatchmentRestorationOverview({ iso3 }: { iso3: NationalIso3 }) {
  return (
    <NbsFiguresBody
      iso3={iso3}
      card={NATIONAL_LAYER_IDS.riverCatchmentRestoration}
      controls={<RiverCatchmentRestorationControlsPanel />}
    />
  );
}
