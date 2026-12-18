import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiskAccessibilityControlsPanel } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityControlsPanel';
import { RiskAccessibilityFiguresBody } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityFiguresBody';

/**
 * Country disrupted access overview: controls as the first masonry tile, then
 * the measure-gated chart tree and Top regions. Same chart nodes as the detail
 * pane (ranking window from NationalFigureScope).
 */
export function RiskAccessibilityOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <RiskAccessibilityFiguresBody iso3={iso3} controls={<RiskAccessibilityControlsPanel />} />;
}
