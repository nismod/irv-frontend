import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { SocialFacilitiesFiguresBody } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesFiguresBody';

type SocialFacilitiesDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane body segregated by Metric. EAD: facility-type EAD bars + ranking.
 * Damaged Facility Count: threshold dual bars + RP curve + ranking. No profile
 * tile. Chart tree lives in `SocialFacilitiesFiguresBody` (shared with
 * Overview). Charts never flip the metric — only the card Metric
 * control does.
 */
export function SocialFacilitiesDetailPanel({ iso3 }: SocialFacilitiesDetailPanelProps) {
  return <SocialFacilitiesFiguresBody iso3={iso3} />;
}
