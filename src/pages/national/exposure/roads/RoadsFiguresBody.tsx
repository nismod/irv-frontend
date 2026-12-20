import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RoadsClassDetailChart } from '@/pages/national/exposure/roads/RoadsClassDetailChart';
import { RoadsRankingChart } from '@/pages/national/exposure/roads/RoadsRankingChart';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type RoadsFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared Roads chart tree: Road Length by Class, then ranking (Top 10 with
 * class Mix when the class is All), in one `NationalFigureMosaic` for
 * Overview and Detail. Pin / ranking window come from `NationalFigureScope`;
 * the class chart follows the pin while ranking stays the choropleth series.
 * No profile tile — class lengths live on the class chart. Road class is
 * edited in `RoadsControlsPanel` (Overview) and `RoadsCard` (drawer) — same
 * jotai atom.
 */
export function RoadsFiguresBody({ iso3, controls }: RoadsFiguresBodyProps) {
  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'class',
          role: 'chart',
          node: <RoadsClassDetailChart iso3={iso3} />,
        },
        {
          id: 'ranking',
          role: 'ranking',
          node: <RoadsRankingChart iso3={iso3} />,
        },
      ]}
    />
  );
}
