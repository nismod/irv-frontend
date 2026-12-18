import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiskCapitalStockFiguresBody } from '@/pages/national/risk/capital-stock/RiskCapitalStockFiguresBody';

type RiskCapitalStockDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane: sector chart, RP curve, ranking. Chart tree lives in
 * `RiskCapitalStockFiguresBody` (shared with Overview). Sector and RP
 * share a wide half|half row; no profile tile — place total lives on the
 * sector chart. Ranking is full-width below.
 */
export function RiskCapitalStockDetailPanel({ iso3 }: RiskCapitalStockDetailPanelProps) {
  return <RiskCapitalStockFiguresBody iso3={iso3} />;
}
