import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useEducationalFacilitiesLayerControls } from '@/pages/national/exposure/educational-facilities/educationalFacilitiesAtoms';
import { FacilityControlsPanel } from '@/pages/national/exposure/facility/FacilityControlsPanel';
import { FacilityFiguresBody } from '@/pages/national/exposure/facility/FacilityFiguresBody';

/**
 * Country educational facilities: controls as the first masonry tile (metric,
 * population group for per 100,000), rate-by-group chart with the facility
 * count, and Top 10. Same chart nodes as the detail pane (ranking window from
 * NationalFigureScope). Binds the same jotai atoms as
 * `EducationalFacilitiesCard` — category selection matches Map; Admin 0 only.
 */
export function EducationalFacilitiesOverview({ iso3 }: { iso3: NationalIso3 }) {
  const { metric, setMetric, populationGroup, setPopulationGroup } =
    useEducationalFacilitiesLayerControls();

  return (
    <FacilityFiguresBody
      card="educational-facilities"
      iso3={iso3}
      metric={metric}
      populationGroup={populationGroup}
      onMetricChange={setMetric}
      onPopulationGroupChange={setPopulationGroup}
      controls={
        <FacilityControlsPanel
          ariaLabel="Educational facilities display controls"
          metric={metric}
          onMetricChange={setMetric}
          populationGroup={populationGroup}
          onPopulationGroupChange={setPopulationGroup}
        />
      }
    />
  );
}
