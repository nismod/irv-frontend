import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { CapitalStockRankingChart } from '@/pages/national/exposure/capital-stock/CapitalStockRankingChart';
import { CapitalStockSectorDetailChart } from '@/pages/national/exposure/capital-stock/CapitalStockSectorDetailChart';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type CapitalStockFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared Capital Stock chart tree: sector chart and ranking, in one
 * `NationalFigureMosaic` for Overview and Detail. Pin / ranking window come
 * from `NationalFigureScope`; place total is the sector chart center — no
 * separate profile tile. Sector and totals / percentages are edited in
 * `CapitalStockControlsPanel` (Overview) and `CapitalStockCard` (drawer) —
 * same jotai atoms.
 */
export function CapitalStockFiguresBody({ iso3, controls }: CapitalStockFiguresBodyProps) {
  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'sectors',
          role: 'chart',
          node: <CapitalStockSectorDetailChart iso3={iso3} />,
        },
        {
          id: 'ranking',
          role: 'ranking',
          node: <CapitalStockRankingChart iso3={iso3} />,
        },
      ]}
    />
  );
}
