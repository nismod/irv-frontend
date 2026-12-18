import type { ReactNode } from 'react';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { FacilityCard } from '@/pages/national/exposure/facility/facilityCard';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import { FacilityRankingChart } from '@/pages/national/exposure/facility/FacilityRankingChart';
import { FacilityRateByGroupDetailChart } from '@/pages/national/exposure/facility/FacilityRateByGroupChart';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import { NationalFigureMosaic } from '@/pages/national/shared/detail/NationalFigureMosaic';

type FacilityFiguresBodyProps = {
  card: FacilityCard;
  iso3: NationalIso3;
  metric: FacilityMetric;
  populationGroup: DemographicGroup;
  onMetricChange: (metric: FacilityMetric) => void;
  onPopulationGroupChange: (group: DemographicGroup) => void;
  /**
   * Overview-only: first masonry tile. Detail omits — knobs stay on the
   * drawer card.
   */
  controls?: ReactNode;
};

/**
 * Shared chart tree for one facility layer (Healthcare or Educational): rate-
 * by-group chart (inline Facility Count metric), then ranking, in one
 * `NationalFigureMosaic` for Overview and Detail. Pin / ranking window come
 * from `NationalFigureScope`; the rate chart follows the pin while ranking
 * stays the choropleth series. Metric and population group are edited in
 * `FacilityControlsPanel` (Overview) and `FacilityExposureCard` (drawer) —
 * same per-layer jotai atoms, passed in by the caller. Rate-chart clicks
 * write them only when `NationalFigureScope` is `stage`. No profile tile.
 */
export function FacilityFiguresBody({
  card,
  iso3,
  metric,
  populationGroup,
  onMetricChange,
  onPopulationGroupChange,
  controls,
}: FacilityFiguresBodyProps) {
  return (
    <NationalFigureMosaic
      controls={controls}
      tiles={[
        {
          id: 'rates',
          role: 'chart',
          node: (
            <FacilityRateByGroupDetailChart
              card={card}
              iso3={iso3}
              metric={metric}
              populationGroup={populationGroup}
              onMetricChange={onMetricChange}
              onPopulationGroupChange={onPopulationGroupChange}
            />
          ),
        },
        {
          id: 'ranking',
          role: 'ranking',
          node: (
            <FacilityRankingChart
              card={card}
              iso3={iso3}
              metric={metric}
              populationGroup={populationGroup}
            />
          ),
        },
      ]}
    />
  );
}
