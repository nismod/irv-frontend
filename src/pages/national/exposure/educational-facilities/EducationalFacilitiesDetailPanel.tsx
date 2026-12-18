import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useEducationalFacilitiesLayerControls } from '@/pages/national/exposure/educational-facilities/educationalFacilitiesAtoms';
import { FacilityDetailPanel } from '@/pages/national/exposure/facility/FacilityDetailPanel';

/**
 * Opaque-pane body for Educational Facilities — closes over that card's session.
 */
export function EducationalFacilitiesDetailPanel({ iso3 }: { iso3: NationalIso3 }) {
  const { metric, populationGroup, setMetric, setPopulationGroup } =
    useEducationalFacilitiesLayerControls();
  return (
    <FacilityDetailPanel
      card="educational-facilities"
      iso3={iso3}
      metric={metric}
      populationGroup={populationGroup}
      onMetricChange={setMetric}
      onPopulationGroupChange={setPopulationGroup}
    />
  );
}
