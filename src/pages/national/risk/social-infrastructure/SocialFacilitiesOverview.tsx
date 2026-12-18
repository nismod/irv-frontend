import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { SocialFacilitiesControlsPanel } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesControlsPanel';
import { SocialFacilitiesFiguresBody } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesFiguresBody';

/**
 * Country facility damage overview: controls as the first masonry tile, then
 * the metric-gated chart tree and Top regions. Same chart nodes as the detail
 * pane (ranking window from NationalFigureScope).
 */
export function SocialFacilitiesOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <SocialFacilitiesFiguresBody iso3={iso3} controls={<SocialFacilitiesControlsPanel />} />;
}
