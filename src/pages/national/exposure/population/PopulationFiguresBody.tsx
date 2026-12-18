import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { PopulationAgeDetailChart } from '@/pages/national/exposure/population/PopulationAgeChart';
import { PopulationRankingChart } from '@/pages/national/exposure/population/PopulationRankingChart';
import { PopulationSexDetailChart } from '@/pages/national/exposure/population/PopulationSexChart';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type PopulationFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared Population chart tree: Age and Sex peer charts, then ranking, in one
 * `NationalFigureMosaic` for Overview and Detail. No profile tile — Total is
 * the composition doughnut home and Females 15–49 lives on the Sex chart
 * StatCell. Pin / ranking window come from `NationalFigureScope`; charts
 * follow the pin while ranking stays the choropleth series. Demographic group
 * and totals / percentages are edited in `PopulationControlsPanel` (Overview)
 * and `PopulationCard` (drawer) — same jotai atoms.
 */
export function PopulationFiguresBody({ iso3, controls }: PopulationFiguresBodyProps) {
  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'age',
          role: 'chart',
          node: <PopulationAgeDetailChart iso3={iso3} />,
        },
        {
          id: 'sex',
          role: 'chart',
          node: <PopulationSexDetailChart iso3={iso3} />,
        },
        {
          id: 'ranking',
          role: 'ranking',
          node: <PopulationRankingChart iso3={iso3} />,
        },
      ]}
    />
  );
}
