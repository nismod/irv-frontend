import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { FacilityDetailPanel } from '@/pages/national/exposure/facility/FacilityDetailPanel';
import { useHealthcareFacilitiesLayerControls } from '@/pages/national/exposure/healthcare-facilities/healthcareFacilitiesAtoms';

/**
 * Opaque-pane body for Healthcare Facilities — closes over that card's session.
 */
export function HealthcareFacilitiesDetailPanel({ iso3 }: { iso3: NationalIso3 }) {
  const { metric, populationGroup, setMetric, setPopulationGroup } =
    useHealthcareFacilitiesLayerControls();
  return (
    <FacilityDetailPanel
      card="healthcare-facilities"
      iso3={iso3}
      metric={metric}
      populationGroup={populationGroup}
      onMetricChange={setMetric}
      onPopulationGroupChange={setPopulationGroup}
    />
  );
}
