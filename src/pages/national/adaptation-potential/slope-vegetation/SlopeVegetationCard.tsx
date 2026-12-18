import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import { useSlopeVegetationLayerControls } from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationAtoms';
import {
  SLOPE_VEGETATION_DESCRIPTION,
  SLOPE_VEGETATION_TITLE,
} from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';
import { SlopeVegetationFields } from '@/pages/national/adaptation-potential/slope-vegetation/SlopeVegetationFields';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function SlopeVegetationCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.slopeVegetation);
  const { landUse, setLandUse, metric, setMetric, approach, setApproach } =
    useSlopeVegetationLayerControls();

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={SLOPE_VEGETATION_TITLE}
      description={SLOPE_VEGETATION_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.slopeVegetation} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <SlopeVegetationFields
            landUse={landUse}
            onLandUseChange={setLandUse}
            metric={metric}
            onMetricChange={setMetric}
            approach={approach}
            onApproachChange={setApproach}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
