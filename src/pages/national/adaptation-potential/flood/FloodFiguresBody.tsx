import type { ReactNode } from 'react';

import type { FloodCardId } from '@/pages/national/adaptation-potential/flood/floodCard';
import { FloodRankingChart } from '@/pages/national/adaptation-potential/flood/FloodRankingChart';
import { FloodUrbanisationDetailChart } from '@/pages/national/adaptation-potential/flood/FloodUrbanisationDetailChart';
import {
  useFloodProtectionFill,
  useRiverNetworkDims,
  useRiverNetworkFill,
} from '@/pages/national/adaptation-potential/flood/useFloodFill';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type FloodFiguresBodyProps = {
  iso3: NationalIso3;
  card: FloodCardId;
  /**
   * Overview-only: first masonry tile (River Network Context). Detail and
   * Existing Flood Protection omit — no knobs / knobs stay on the drawer.
   */
  controls?: ReactNode;
};

/**
 * Shared flood chart tree for one card, in one `NationalFigureMosaic` for
 * Overview and Detail. Pin / ranking window come from `NationalFigureScope`.
 *
 * - Existing Flood Protection: ranking only (National Protection Standard is a
 *   ranking figure, not a pin-following profile). The Card has no fields, so
 *   there is no controls panel.
 * - River Network Context: urbanisation class chart, then ranking (with Mix on
 *   All). The class is edited in `RiverNetworkContextControlsPanel` (Overview)
 *   and `RiverNetworkContextCard` (drawer) — same jotai atom.
 */
export function FloodFiguresBody({ iso3, card, controls }: FloodFiguresBodyProps) {
  switch (card) {
    case NATIONAL_LAYER_IDS.existingFloodProtection:
      return <FloodProtectionFigures iso3={iso3} />;
    case NATIONAL_LAYER_IDS.riverNetworkContext:
      return <RiverNetworkFigures iso3={iso3} controls={controls} />;
  }
}

/** Ranking with place Protection Standard in chart metrics. */
function FloodProtectionFigures({ iso3 }: { iso3: NationalIso3 }) {
  const fill = useFloodProtectionFill(iso3);

  return (
    <NationalFigureMosaic
      tiles={[
        {
          id: 'ranking',
          role: 'ranking',
          node: (
            <FloodRankingChart
              iso3={iso3}
              card={NATIONAL_LAYER_IDS.existingFloodProtection}
              dims={{}}
              fill={fill}
            />
          ),
        },
      ]}
    />
  );
}

/** River length by urbanisation + ranking. Class bands live only on the chart. */
function RiverNetworkFigures({ iso3, controls }: { iso3: NationalIso3; controls?: ReactNode }) {
  const dims = useRiverNetworkDims();
  const fill = useRiverNetworkFill(iso3);

  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'urbanisation',
          role: 'chart',
          node: <FloodUrbanisationDetailChart iso3={iso3} />,
        },
        {
          id: 'ranking',
          role: 'ranking',
          node: (
            <FloodRankingChart
              iso3={iso3}
              card={NATIONAL_LAYER_IDS.riverNetworkContext}
              dims={dims}
              fill={fill}
            />
          ),
        },
      ]}
    />
  );
}
