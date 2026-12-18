import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiskAccessibilityLayerControls } from '@/pages/national/risk/social-infrastructure/riskAccessibilityAtoms';
import { RiskAccessibilityFacilityDisruptionChart } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityFacilityDisruptionChart';
import { RiskAccessibilityFacilityModeChart } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityFacilityModeChart';
import { RiskAccessibilityGroupChart } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityGroupChart';
import { RiskAccessibilityRankingChart } from '@/pages/national/risk/social-infrastructure/RiskAccessibilityRankingChart';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type RiskAccessibilityFiguresBodyProps = {
  iso3: NationalIso3;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared Disrupted Access chart tree, segregated by Measure: facility ×
 * disruption, facility × travel mode, population group, ranking last, in one
 * `NationalFigureMosaic` for Overview and Detail. Pin / ranking window come
 * from `NationalFigureScope`. Facility type, travel mode, population group,
 * disruption type, and measure are edited in `RiskAccessibilityControlsPanel`
 * (Overview) and `RiskAccessibilityCard` (drawer) — same jotai atoms. The
 * disruption dual writes facility + disruption, the mode dual writes facility
 * + mode, and the group chart writes population group only; none flip Measure
 * — only the Measure control does.
 */
export function RiskAccessibilityFiguresBody({
  iso3,
  controls,
}: RiskAccessibilityFiguresBodyProps) {
  const { measure } = useRiskAccessibilityLayerControls();

  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'facility-disruption',
          role: 'chart',
          node: <RiskAccessibilityFacilityDisruptionChart iso3={iso3} measure={measure} />,
        },
        {
          id: 'facility-mode',
          role: 'chart',
          node: <RiskAccessibilityFacilityModeChart iso3={iso3} measure={measure} />,
        },
        {
          id: 'groups',
          role: 'chart',
          node: <RiskAccessibilityGroupChart iso3={iso3} measure={measure} />,
        },
        {
          id: 'ranking',
          role: 'ranking',
          node: <RiskAccessibilityRankingChart iso3={iso3} />,
        },
      ]}
    />
  );
}
