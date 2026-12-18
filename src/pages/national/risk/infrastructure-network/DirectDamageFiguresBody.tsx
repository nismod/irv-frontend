import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { DirectDamageClassDetailChart } from '@/pages/national/risk/infrastructure-network/DirectDamageClassDetailChart';
import { DirectDamageInfrastructureDetailChart } from '@/pages/national/risk/infrastructure-network/DirectDamageInfrastructureDetailChart';
import { DirectDamageProfileBlock } from '@/pages/national/risk/infrastructure-network/DirectDamageProfileBlock';
import { DirectDamageRankingChart } from '@/pages/national/risk/infrastructure-network/DirectDamageRankingChart';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import {
  NationalFigureMosaic,
  type NationalFigureTile,
} from '@/pages/national/shared/detail/NationalFigureMosaic';

type DirectDamageFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared Direct Damage chart tree, gated by session Hazard and Infrastructure
 * Type, in one `NationalFigureMosaic` for Overview and Detail. Flooding +
 * road: infrastructure-type chart and class chart peers + ranking. Flooding +
 * rail: infrastructure-type chart + ranking (EAD lives on the type chart).
 * Cyclone + power: thin EAD profile + ranking. Pin / ranking window come from
 * `NationalFigureScope`. Hazard, infrastructure type, and road class are
 * edited in `DirectDamageControlsPanel` (Overview) and `DirectDamageCard`
 * (drawer) — same jotai atoms.
 */
export function DirectDamageFiguresBody({ iso3, controls }: DirectDamageFiguresBodyProps) {
  const { hazard, infrastructureType } = useInfrastructureNetworkRiskControls();
  const isFlooding = hazard === 'river_flood';
  const isRoad = infrastructureType === 'road';

  const tiles: NationalFigureTile[] = [];

  if (isFlooding) {
    tiles.push({
      id: 'infrastructure',
      role: 'chart',
      node: <DirectDamageInfrastructureDetailChart iso3={iso3} />,
    });
    if (isRoad) {
      tiles.push({
        id: 'class',
        role: 'chart',
        node: <DirectDamageClassDetailChart iso3={iso3} />,
      });
    }
  } else {
    tiles.push({
      id: 'profile',
      role: 'profile',
      node: <DirectDamageProfileBlock iso3={iso3} />,
    });
  }

  tiles.push({
    id: 'ranking',
    role: 'ranking',
    node: <DirectDamageRankingChart iso3={iso3} />,
  });

  return <NationalFigureMosaic controls={controls} tiles={tiles} />;
}
