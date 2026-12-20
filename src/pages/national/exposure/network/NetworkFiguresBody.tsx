import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { NetworkCard } from '@/pages/national/exposure/network/networkCard';
import { NetworkRankingChart } from '@/pages/national/exposure/network/NetworkRankingChart';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type NetworkFiguresBodyProps = {
  card: NetworkCard;
  iso3: NationalIso3;
};

/**
 * Shared chart tree for a thin network-length layer (rail / power): ranking
 * only, in one `NationalFigureMosaic` for Overview and Detail. The country
 * Total (`Total Rail` / `Total Power`) is the inline StatCell on the ranking,
 * so there is no profile tile and no controls — the table is a single km
 * series per card. Ranking window comes from `NationalFigureScope`.
 */
export function NetworkFiguresBody({ card, iso3 }: NetworkFiguresBodyProps) {
  return (
    <NationalFigureMosaic
      tiles={[
        {
          id: 'ranking',
          role: 'ranking',
          node: <NetworkRankingChart card={card} iso3={iso3} />,
        },
      ]}
    />
  );
}
