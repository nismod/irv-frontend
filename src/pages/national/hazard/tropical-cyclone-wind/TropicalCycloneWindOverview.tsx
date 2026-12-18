import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { TropicalCycloneWindControlsPanel } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindControlsPanel';
import { TropicalCycloneWindFiguresBody } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindFiguresBody';

/**
 * Country tropical cyclone wind overview: controls as the first masonry tile,
 * then threshold / category / curve charts and Top regions (or an empty
 * message tile when the country has no wind values). Same chart nodes as the
 * detail pane (ranking window from NationalFigureScope).
 */
export function TropicalCycloneWindOverview({ iso3 }: { iso3: NationalIso3 }) {
  return (
    <TropicalCycloneWindFiguresBody iso3={iso3} controls={<TropicalCycloneWindControlsPanel />} />
  );
}
