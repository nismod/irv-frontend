import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { CapitalStockControlsPanel } from '@/pages/national/exposure/capital-stock/CapitalStockControlsPanel';
import { CapitalStockFiguresBody } from '@/pages/national/exposure/capital-stock/CapitalStockFiguresBody';

/**
 * Country capital stock overview: controls as the first masonry tile, then
 * sector chart and Top regions. Same chart nodes as the detail pane (ranking
 * window from NationalFigureScope).
 */
export function CapitalStockOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <CapitalStockFiguresBody iso3={iso3} controls={<CapitalStockControlsPanel />} />;
}
