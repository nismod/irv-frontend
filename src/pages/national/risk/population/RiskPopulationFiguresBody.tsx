import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RiskPopulationAgeDetailChart } from '@/pages/national/risk/population/RiskPopulationAgeChart';
import { useRiskPopulationLayerControls } from '@/pages/national/risk/population/riskPopulationAtoms';
import { RiskPopulationConcentrationCurve } from '@/pages/national/risk/population/RiskPopulationConcentrationCurve';
import { RiskPopulationCurveBlock } from '@/pages/national/risk/population/RiskPopulationCurveBlock';
import { RiskPopulationCompositionDetailChart } from '@/pages/national/risk/population/RiskPopulationQuintileChart';
import { RiskPopulationRankingChart } from '@/pages/national/risk/population/RiskPopulationRankingChart';
import { RiskPopulationSexDetailChart } from '@/pages/national/risk/population/RiskPopulationSexChart';
import {
  NationalFigureMosaic,
  type NationalFigureTile,
} from '@/pages/national/shared/detail/NationalFigureMosaic';

type RiskPopulationFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared Population Exposure chart tree for the active Population Layer only
 * (Overview mirrors Detail — it never stacks both layers), in one
 * `NationalFigureMosaic`. No profile tile: Total is the composition doughnut
 * home, and Females 15–49 / Poorest 40% live on the Sex / Wealth StatCells
 * (group writes only, no Layer flip).
 *
 * - Demographics: Age and Sex peer charts, return-period curve, ranking.
 * - Wealth: quintile composition, return-period curve and inequality peer
 *   charts, ranking. Inequality is wealth-layer only (the concentration index
 *   ranks people by wealth).
 *
 * Pin / ranking window come from `NationalFigureScope`. Population layer,
 * group, and risk metric are edited in `RiskPopulationControlsPanel`
 * (Overview) and `RiskPopulationCard` (drawer) — same jotai atoms.
 */
export function RiskPopulationFiguresBody({ iso3, controls }: RiskPopulationFiguresBodyProps) {
  const { populationLayer } = useRiskPopulationLayerControls();
  const isDemographics = populationLayer === 'demographics';

  const curve: NationalFigureTile = {
    id: 'curve',
    role: 'chart',
    node: <RiskPopulationCurveBlock iso3={iso3} />,
  };
  const ranking: NationalFigureTile = {
    id: 'ranking',
    role: 'ranking',
    node: <RiskPopulationRankingChart iso3={iso3} />,
  };

  if (isDemographics) {
    return (
      <NationalFigureMosaic
        controls={controls}
        tiles={[
          {
            id: 'age',
            role: 'chart',
            node: <RiskPopulationAgeDetailChart iso3={iso3} />,
          },
          {
            id: 'sex',
            role: 'chart',
            node: <RiskPopulationSexDetailChart iso3={iso3} />,
          },
          curve,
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
          id: 'composition',
          role: 'chart',
          node: <RiskPopulationCompositionDetailChart iso3={iso3} />,
        },
        curve,
        {
          id: 'inequality',
          role: 'chart',
          node: <RiskPopulationConcentrationCurve iso3={iso3} />,
        },
        ranking,
      ]}
    />
  );
}
