import { NetworkDetailPanel } from '@/pages/national/exposure/network/NetworkDetailPanel';
import type { NationalIso3 } from '@/pages/national/nationalIso3';

/** Opaque-pane body for Power. */
export function PowerDetailPanel({ iso3 }: { iso3: NationalIso3 }) {
  return <NetworkDetailPanel card="power" iso3={iso3} />;
}
