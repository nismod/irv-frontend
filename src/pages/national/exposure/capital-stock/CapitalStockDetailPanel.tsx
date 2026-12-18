import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { CapitalStockFiguresBody } from '@/pages/national/exposure/capital-stock/CapitalStockFiguresBody';

type CapitalStockDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane: sector chart and ranking. Chart tree lives in
 * `CapitalStockFiguresBody` (shared with Overview).
 * Place total is the sector chart center — no separate profile tile.
 */
export function CapitalStockDetailPanel({ iso3 }: CapitalStockDetailPanelProps) {
  return <CapitalStockFiguresBody iso3={iso3} />;
}
