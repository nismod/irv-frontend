import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiskCapitalStockCurveBlock } from '@/pages/national/risk/capital-stock/RiskCapitalStockCurveBlock';
import { RiskCapitalStockRankingChart } from '@/pages/national/risk/capital-stock/RiskCapitalStockRankingChart';
import { RiskCapitalStockSectorDetailChart } from '@/pages/national/risk/capital-stock/RiskCapitalStockSectorDetailChart';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type RiskCapitalStockFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared Risk Capital Stock chart tree: sector chart and return-period curve
 * as peer charts, then ranking, in one `NationalFigureMosaic` for Overview
 * and Detail. No profile tile — place total lives on the sector chart. Pin /
 * ranking window come from `NationalFigureScope`; sector chart and curve
 * follow the pin while ranking stays the choropleth series. Sector and risk
 * metric are edited in `RiskCapitalStockControlsPanel` (Overview) and
 * `RiskCapitalStockCard` (drawer) — same jotai atoms.
 */
export function RiskCapitalStockFiguresBody({ iso3, controls }: RiskCapitalStockFiguresBodyProps) {
  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'sectors',
          role: 'chart',
          node: <RiskCapitalStockSectorDetailChart iso3={iso3} />,
        },
        {
          id: 'curve',
          role: 'chart',
          node: <RiskCapitalStockCurveBlock iso3={iso3} />,
        },
        {
          id: 'ranking',
          role: 'ranking',
          node: <RiskCapitalStockRankingChart iso3={iso3} />,
        },
      ]}
    />
  );
}
