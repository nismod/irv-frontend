import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NetworkFiguresBody } from '@/pages/national/exposure/network/NetworkFiguresBody';

/**
 * Country rail: Top 10 by length with the national Total on the ranking.
 * Same chart node as the detail pane (ranking window from
 * NationalFigureScope). No controls panel — `RailCard` has no expandable
 * fields — and no Overview-only profile panel.
 */
export function RailOverview({ iso3 }: { iso3: NationalIso3 }) {
  return <NetworkFiguresBody card="rail" iso3={iso3} />;
}
