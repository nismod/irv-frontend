import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { DirectDamageFiguresBody } from '@/pages/national/risk/infrastructure-network/DirectDamageFiguresBody';

type DirectDamageDetailPanelProps = {
  iso3: NationalIso3;
};

/**
 * Opaque-pane body for direct damage.
 * Flooding + road: infrastructure type chart + class chart (half|half) + ranking.
 * Flooding + rail: infrastructure type chart + ranking (EAD lives on the type chart).
 * Cyclone + power: thin EAD profile + ranking. Chart tree lives in
 * `DirectDamageFiguresBody` (shared with Overview).
 */
export function DirectDamageDetailPanel({ iso3 }: DirectDamageDetailPanelProps) {
  return <DirectDamageFiguresBody iso3={iso3} />;
}
