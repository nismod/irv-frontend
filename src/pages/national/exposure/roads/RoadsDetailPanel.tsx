import { RoadsFiguresBody } from '@/pages/national/exposure/roads/RoadsFiguresBody';
import type { NationalIso3 } from '@/pages/national/nationalIso3';

type RoadsDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane body for Roads: class chart, then ranking. Chart tree lives in
 * `RoadsFiguresBody` (shared with Overview). Class lengths live on
 * Road Length by Class — no separate profile tile.
 */
export function RoadsDetailPanel({ iso3 }: RoadsDetailPanelProps) {
  return <RoadsFiguresBody iso3={iso3} />;
}
