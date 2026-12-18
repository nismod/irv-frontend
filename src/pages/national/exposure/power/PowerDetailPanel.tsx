import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NetworkDetailPanel } from '@/pages/national/exposure/network/NetworkDetailPanel';

/** Opaque-pane body for Power. */
export function PowerDetailPanel({ iso3 }: { iso3: NationalIso3 }) {
  return <NetworkDetailPanel card="power" iso3={iso3} />;
}
