import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useSocialFacilitiesLayerControls } from '@/pages/national/risk/social-infrastructure/socialFacilitiesAtoms';
import { SocialFacilitiesEadByFacilityChart } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesEadByFacilityChart';
import { SocialFacilitiesRankingChart } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesRankingChart';
import { SocialFacilitiesReturnPeriodCurve } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesReturnPeriodCurve';
import { SocialFacilitiesThresholdChart } from '@/pages/national/risk/social-infrastructure/SocialFacilitiesThresholdChart';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type SocialFacilitiesFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared Facility Damage chart tree, segregated by Metric, in one
 * `NationalFigureMosaic` for Overview and Detail. EAD: facility-type EAD bars
 * + ranking. Damaged Facility Count: threshold dual bars + return-period
 * curve + ranking. No profile tile. Pin / ranking window come from
 * `NationalFigureScope`. Facility type, metric, flood scenario, and damage
 * threshold are edited in `SocialFacilitiesControlsPanel` (Overview) and
 * `SocialFacilitiesCard` (drawer) — same jotai atoms. Charts never flip the
 * metric; only the Metric control does.
 */
export function SocialFacilitiesFiguresBody({ iso3, controls }: SocialFacilitiesFiguresBodyProps) {
  const { metric } = useSocialFacilitiesLayerControls();
  const onEad = metric === 'ea_damages';

  const ranking = {
    id: 'ranking',
    role: 'ranking',
    node: <SocialFacilitiesRankingChart iso3={iso3} />,
  } as const;

  if (onEad) {
    return (
      <NationalFigureMosaic
        controls={controls}
        tiles={[
          {
            id: 'ead-facility',
            role: 'chart',
            node: <SocialFacilitiesEadByFacilityChart iso3={iso3} />,
          },
          ranking,
        ]}
      />
    );
  }

  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'threshold',
          role: 'chart',
          node: <SocialFacilitiesThresholdChart iso3={iso3} />,
        },
        {
          id: 'curve',
          role: 'chart',
          node: <SocialFacilitiesReturnPeriodCurve iso3={iso3} />,
        },
        ranking,
      ]}
    />
  );
}
