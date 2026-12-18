import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { DirectDamageControlsPanel } from '@/pages/national/risk/infrastructure-network/DirectDamageControlsPanel';
import { DirectDamageFiguresBody } from '@/pages/national/risk/infrastructure-network/DirectDamageFiguresBody';

/**
 * Country direct damage overview: controls as the first masonry tile, then
 * the hazard / infrastructure chart tree and Top regions. Same chart nodes as
 * the detail pane (ranking window from NationalFigureScope).
 */
export function DirectDamageOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <DirectDamageFiguresBody iso3={iso3} controls={<DirectDamageControlsPanel />} />;
}
