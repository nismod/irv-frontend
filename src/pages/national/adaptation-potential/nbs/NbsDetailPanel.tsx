import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import { NbsFiguresBody } from '@/pages/national/adaptation-potential/nbs/NbsFiguresBody';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';

type NbsDetailPanelProps = {
  iso3: NationalIso3;
  card: NbsCardId;
};

/**
 * Opaque-pane body for one NBS card (Slope Vegetation, Mangroves, River
 * Catchment Restoration). Chart tree lives in `NbsFiguresBody`; Detail only
 * picks the shared mosaic.
 */
export function NbsDetailPanel({ iso3, card }: NbsDetailPanelProps) {
  return <NbsFiguresBody iso3={iso3} card={card} />;
}
