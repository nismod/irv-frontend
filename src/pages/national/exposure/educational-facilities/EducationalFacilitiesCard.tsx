import type { ReactNode } from 'react';

import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { useEducationalFacilitiesLayerControls } from '@/pages/national/exposure/educational-facilities/educationalFacilitiesAtoms';
import {
  EDUCATIONAL_FACILITIES_DESCRIPTION,
  EDUCATIONAL_FACILITIES_TITLE,
} from '@/pages/national/exposure/educational-facilities/educationalFacilitiesCopy';
import { FacilityExposureCard } from '@/pages/national/exposure/facility/FacilityExposureCard';

export function EducationalFacilitiesCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const { metric, setMetric, populationGroup, setPopulationGroup } =
    useEducationalFacilitiesLayerControls();

  return (
    <FacilityExposureCard
      layerId={NATIONAL_LAYER_IDS.educationalFacilities}
      title={EDUCATIONAL_FACILITIES_TITLE}
      description={EDUCATIONAL_FACILITIES_DESCRIPTION}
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
