import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiskPopulationControlsPanel } from '@/pages/national/risk/population/RiskPopulationControlsPanel';
import { RiskPopulationFiguresBody } from '@/pages/national/risk/population/RiskPopulationFiguresBody';

/**
 * Country Population Exposure: controls as the first masonry tile, then the
 * chart tree for the active Population Layer only (demographics: Age | Sex +
 * return-period curve; wealth: quintiles + return-period curve | inequality),
 * and Top 10. Mirrors the detail pane — never both stacks. Ranking window from
 * NationalFigureScope; no Overview-only scoreboard or share ranking.
 */
export function RiskPopulationOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <RiskPopulationFiguresBody iso3={iso3} controls={<RiskPopulationControlsPanel />} />;
}
