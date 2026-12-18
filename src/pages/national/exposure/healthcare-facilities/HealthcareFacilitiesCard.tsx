import type { ReactNode } from 'react';

import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { FacilityExposureCard } from '@/pages/national/exposure/facility/FacilityExposureCard';
import { useHealthcareFacilitiesLayerControls } from '@/pages/national/exposure/healthcare-facilities/healthcareFacilitiesAtoms';
import {
  HEALTHCARE_FACILITIES_DESCRIPTION,
  HEALTHCARE_FACILITIES_TITLE,
} from '@/pages/national/exposure/healthcare-facilities/healthcareFacilitiesCopy';

export function HealthcareFacilitiesCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const { metric, setMetric, populationGroup, setPopulationGroup } =
    useHealthcareFacilitiesLayerControls();

  return (
    <FacilityExposureCard
      layerId={NATIONAL_LAYER_IDS.healthcareFacilities}
      title={HEALTHCARE_FACILITIES_TITLE}
      description={HEALTHCARE_FACILITIES_DESCRIPTION}
      metric={metric}
      onMetricChange={setMetric}
      populationGroup={populationGroup}
      onPopulationGroupChange={setPopulationGroup}
      legend={legend}
      busy={busy}
      error={error}
    />
  );
}
