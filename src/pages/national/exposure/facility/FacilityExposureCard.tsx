import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  useNationalLayerVisibility,
  type NationalLayerId,
} from '@/pages/national/catalogue/nationalLayers';
import { FacilityFields } from '@/pages/national/exposure/facility/FacilityFields';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

/** Facility card. The population group select is shown only for facilities per 100,000 people. */
export function FacilityExposureCard({
  layerId,
  title,
  description,
  metric,
  onMetricChange,
  populationGroup,
  onPopulationGroupChange,
  legend,
  busy,
  error,
}: {
  layerId: Exclude<NationalLayerId, 'indirect-impacts'>;
  title: string;
  description: string;
  metric: FacilityMetric;
  onMetricChange: (metric: FacilityMetric) => void;
  populationGroup: DemographicGroup;
  onPopulationGroupChange: (group: DemographicGroup) => void;
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(layerId);

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={title}
      description={description}
      headerLinks={<NationalLayerResourceLinks layerId={layerId} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <FacilityFields
            metric={metric}
            onMetricChange={onMetricChange}
            populationGroup={populationGroup}
            onPopulationGroupChange={onPopulationGroupChange}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
