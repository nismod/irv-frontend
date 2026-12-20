import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RoadsControlsPanel } from '@/pages/national/exposure/roads/RoadsControlsPanel';
import { RoadsFiguresBody } from '@/pages/national/exposure/roads/RoadsFiguresBody';

/**
 * Country roads overview: controls as the first masonry tile, then class chart
 * and Top regions. Same chart nodes as the detail pane (ranking window from
 * NationalFigureScope).
 */
export function RoadsOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <RoadsFiguresBody iso3={iso3} controls={<RoadsControlsPanel />} />;
}
