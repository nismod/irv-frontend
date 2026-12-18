import { MangrovesControlsPanel } from '@/pages/national/adaptation-potential/mangroves/MangrovesControlsPanel';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import { NbsFiguresBody } from '@/pages/national/adaptation-potential/nbs/NbsFiguresBody';
import { SlopeVegetationControlsPanel } from '@/pages/national/adaptation-potential/slope-vegetation/SlopeVegetationControlsPanel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/** NBS cards with a class dimension (River Catchment has its own Overview). */
type NbsClassCardId = Exclude<NbsCardId, typeof NATIONAL_LAYER_IDS.riverCatchmentRestoration>;

/**
 * Country Slope Vegetation / Mangroves: layer controls as the first masonry
 * tile (class, metric, approach), scoreboard, class chart, and Top 10. Same
 * chart nodes as the detail pane (ranking window from NationalFigureScope).
 * Category selection matches Map; Admin 0 only.
 */
export function NbsOpportunityOverview({
  iso3,
  card,
}: {
  iso3: NationalIso3;
  card: NbsClassCardId;
}) {
  return (
    <NbsFiguresBody
      iso3={iso3}
      card={card}
      controls={
        card === NATIONAL_LAYER_IDS.slopeVegetation ? (
          <SlopeVegetationControlsPanel />
        ) : (
          <MangrovesControlsPanel />
        )
      }
    />
  );
}
