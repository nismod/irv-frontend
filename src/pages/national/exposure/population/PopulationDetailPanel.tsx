import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { PopulationFiguresBody } from '@/pages/national/exposure/population/PopulationFiguresBody';

type PopulationDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane body for Population: Age|Sex half|half, then ranking. Chart tree
 * lives in `PopulationFiguresBody` (shared with Overview). No profile
 * tile; charts follow the pin while ranking stays the choropleth series.
 */
export function PopulationDetailPanel({ iso3 }: PopulationDetailPanelProps) {
  return <PopulationFiguresBody iso3={iso3} />;
}
