import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiskPopulationFiguresBody } from '@/pages/national/risk/population/RiskPopulationFiguresBody';

type RiskPopulationDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane mosaic for population risk. No profile tile — Total is the
 * composition doughnut home; Females 15–49 and Poorest 40% live on Sex /
 * Wealth StatCells (group writes only, no Layer flip).
 *
 * Demographics: Age|Sex half|half, RP full, ranking.
 * Wealth: quintiles full, RP|Inequality half|half, ranking.
 * Inequality is wealth-layer only (CI ranks people by wealth). Chart tree
 * lives in `RiskPopulationFiguresBody` (shared with Overview).
 */
export function RiskPopulationDetailPanel({ iso3 }: RiskPopulationDetailPanelProps) {
  return <RiskPopulationFiguresBody iso3={iso3} />;
}
