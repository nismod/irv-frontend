import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import { useRiverCatchmentRestorationLayerControls } from '@/pages/national/adaptation-potential/river-catchment-restoration/riverCatchmentRestorationAtoms';
import {
  RIVER_CATCHMENT_RESTORATION_DESCRIPTION,
  RIVER_CATCHMENT_RESTORATION_TITLE,
} from '@/pages/national/adaptation-potential/river-catchment-restoration/riverCatchmentRestorationCopy';
import { RiverCatchmentRestorationFields } from '@/pages/national/adaptation-potential/river-catchment-restoration/RiverCatchmentRestorationFields';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function RiverCatchmentRestorationCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.riverCatchmentRestoration);
  const { metric, setMetric, approach, setApproach } = useRiverCatchmentRestorationLayerControls();

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={RIVER_CATCHMENT_RESTORATION_TITLE}
      description={RIVER_CATCHMENT_RESTORATION_DESCRIPTION}
      headerLinks={
        <NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.riverCatchmentRestoration} />
      }
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <RiverCatchmentRestorationFields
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
