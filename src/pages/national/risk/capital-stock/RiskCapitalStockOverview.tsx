import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiskCapitalStockControlsPanel } from '@/pages/national/risk/capital-stock/RiskCapitalStockControlsPanel';
import { RiskCapitalStockFiguresBody } from '@/pages/national/risk/capital-stock/RiskCapitalStockFiguresBody';

/**
 * Country capital stock risk overview: controls as the first masonry tile,
 * then sector chart, curve, and Top regions. Same chart nodes as the detail
 * pane (ranking window from NationalFigureScope).
 */
export function RiskCapitalStockOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <RiskCapitalStockFiguresBody iso3={iso3} controls={<RiskCapitalStockControlsPanel />} />;
}
