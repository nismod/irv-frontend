import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiverFloodingControlsPanel } from '@/pages/national/hazard/river-flooding/RiverFloodingControlsPanel';
import { RiverFloodingFiguresBody } from '@/pages/national/hazard/river-flooding/RiverFloodingFiguresBody';

/**
 * Country river flooding overview: controls as the first masonry tile, then
 * profile, curve, and Top regions. Same chart nodes as the detail pane
 * (ranking window from NationalFigureScope).
 */
export function RiverFloodingOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <RiverFloodingFiguresBody iso3={iso3} controls={<RiverFloodingControlsPanel />} />;
}
