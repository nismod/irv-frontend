import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { NetworkCard } from '@/pages/national/exposure/network/networkCard';
import { NetworkFiguresBody } from '@/pages/national/exposure/network/NetworkFiguresBody';

type NetworkDetailPanelProps = {
  card: NetworkCard;
  iso3: NationalIso3;
};

/**
 * Opaque pane for a thin network-length layer (rail / power). Chart tree lives
 * in `NetworkFiguresBody` (shared with Overview). Ranking-only —
 * admin0 Total lives on the ranking metrics StatCell; no separate National /
 * Regional Profile tile.
 */
export function NetworkDetailPanel({ card, iso3 }: NetworkDetailPanelProps) {
  return <NetworkFiguresBody card={card} iso3={iso3} />;
}
