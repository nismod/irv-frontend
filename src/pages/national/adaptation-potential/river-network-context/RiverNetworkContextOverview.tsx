import { FloodFiguresBody } from '@/pages/national/adaptation-potential/flood/FloodFiguresBody';
import { RiverNetworkContextControlsPanel } from '@/pages/national/adaptation-potential/river-network-context/RiverNetworkContextControlsPanel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * Country River Network Context: urbanisation control as the first masonry
 * tile, urbanisation class chart, and Top 10 with Mix. Same chart nodes as the
 * detail pane (no profile tile; ranking window from NationalFigureScope).
 */
export function RiverNetworkContextOverview({ iso3 }: { iso3: NationalIso3 }) {
  return (
    <FloodFiguresBody
      iso3={iso3}
      card={NATIONAL_LAYER_IDS.riverNetworkContext}
      controls={<RiverNetworkContextControlsPanel />}
    />
  );
}
