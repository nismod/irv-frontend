import type { FloodCardId } from '@/pages/national/adaptation-potential/flood/floodCard';
import { FloodFiguresBody } from '@/pages/national/adaptation-potential/flood/FloodFiguresBody';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';

type FloodDetailPanelProps = {
  iso3: NationalIso3;
  card: FloodCardId;
};

/**
 * Opaque-pane body for one flood card (Existing Flood Protection, River
 * Network Context). Chart tree lives in `FloodFiguresBody`; Detail only picks
 * the shared mosaic.
 */
export function FloodDetailPanel({ iso3, card }: FloodDetailPanelProps) {
  return <FloodFiguresBody iso3={iso3} card={card} />;
}
