import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiverFloodingCurveBlock } from '@/pages/national/hazard/river-flooding/RiverFloodingCurveBlock';
import { RiverFloodingProfileBlock } from '@/pages/national/hazard/river-flooding/RiverFloodingProfileBlock';
import { RiverFloodingRankingChart } from '@/pages/national/hazard/river-flooding/RiverFloodingRankingChart';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type RiverFloodingFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared River Flooding figure tree: profile (all four metrics at the selected
 * return period), return-period curve (all return periods at the selected
 * metric), then ranking, in one `NationalFigureMosaic` for Overview and
 * Detail. Pin / ranking window come from `NationalFigureScope`; profile and
 * curve swap country ↔ pin while ranking stays the choropleth series. Return
 * period and metric are edited in `RiverFloodingControlsPanel` (Overview) and
 * `RiverFloodingCard` (drawer) — same jotai atoms.
 */
export function RiverFloodingFiguresBody({ iso3, controls }: RiverFloodingFiguresBodyProps) {
  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'profile',
          role: 'profile',
          node: <RiverFloodingProfileBlock iso3={iso3} />,
        },
        {
          id: 'curve',
          role: 'chart',
          node: <RiverFloodingCurveBlock iso3={iso3} />,
        },
        {
          id: 'ranking',
          role: 'ranking',
          node: <RiverFloodingRankingChart iso3={iso3} />,
        },
      ]}
    />
  );
}
