import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { useRiverFloodingLayerControls } from '@/pages/national/hazard/river-flooding/riverFloodingAtoms';
import {
  RIVER_FLOODING_DESCRIPTION,
  RIVER_FLOODING_TITLE,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { RiverFloodingFields } from '@/pages/national/hazard/river-flooding/RiverFloodingFields';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function RiverFloodingCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const river = useNationalLayerVisibility(NATIONAL_LAYER_IDS.riverFlooding);
  const { returnPeriod, setReturnPeriod, metric, setMetric } = useRiverFloodingLayerControls();

  return (
    <VisibilityCard
      visible={river.visible}
      onVisibleChange={river.onVisibleChange}
      title={RIVER_FLOODING_TITLE}
      description={RIVER_FLOODING_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.riverFlooding} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <RiverFloodingFields
            returnPeriod={returnPeriod}
            onReturnPeriodChange={setReturnPeriod}
            metric={metric}
            onMetricChange={setMetric}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
