import { PopulationControlsPanel } from '@/pages/national/exposure/population/PopulationControlsPanel';
import { PopulationFiguresBody } from '@/pages/national/exposure/population/PopulationFiguresBody';
import type { NationalIso3 } from '@/pages/national/nationalIso3';

/**
 * Country people overview: controls as the first masonry tile, then Age|Sex
 * peer charts and Top regions. Same chart nodes as the detail pane (ranking
 * window from NationalFigureScope). No Overview-only stat board.
 */
export function PopulationOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <PopulationFiguresBody iso3={iso3} controls={<PopulationControlsPanel />} />;
}
