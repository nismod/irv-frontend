import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { FacilityControlsPanel } from '@/pages/national/exposure/facility/FacilityControlsPanel';
import { FacilityFiguresBody } from '@/pages/national/exposure/facility/FacilityFiguresBody';
import { useHealthcareFacilitiesLayerControls } from '@/pages/national/exposure/healthcare-facilities/healthcareFacilitiesAtoms';

/**
 * Country healthcare facilities: controls as the first masonry tile (metric,
 * population group for per 100,000), rate-by-group chart with the facility
 * count, and Top 10. Same chart nodes as the detail pane (ranking window from
 * NationalFigureScope). Binds the same jotai atoms as
 * `HealthcareFacilitiesCard` — category selection matches Map; Admin 0 only.
 */
export function HealthcareFacilitiesOverview({ iso3 }: { iso3: NationalIso3 }) {
  const { metric, setMetric, populationGroup, setPopulationGroup } =
    useHealthcareFacilitiesLayerControls();

  return (
    <FacilityFiguresBody
      card="healthcare-facilities"
      iso3={iso3}
      metric={metric}
      populationGroup={populationGroup}
      onMetricChange={setMetric}
      onPopulationGroupChange={setPopulationGroup}
      controls={
        <FacilityControlsPanel
          ariaLabel="Healthcare facilities display controls"
          metric={metric}
          onMetricChange={setMetric}
          populationGroup={populationGroup}
          onPopulationGroupChange={setPopulationGroup}
        />
      }
    />
  );
}
