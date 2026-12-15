import { NetworkFiguresBody } from '@/pages/national/exposure/network/NetworkFiguresBody';
import type { NationalIso3 } from '@/pages/national/nationalIso3';

/**
 * Country power: Top 10 by transmission length with the national Total on the
 * ranking. Same chart node as the detail pane (ranking window from
 * NationalFigureScope). No controls panel — `PowerCard` has no expandable
 * fields — and no Overview-only profile panel.
 */
export function PowerOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <NetworkFiguresBody card="power" iso3={iso3} />;
}
