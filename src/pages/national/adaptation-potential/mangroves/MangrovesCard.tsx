import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import { useMangrovesLayerControls } from '@/pages/national/adaptation-potential/mangroves/mangrovesAtoms';
import {
  MANGROVES_DESCRIPTION,
  MANGROVES_TITLE,
} from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';
import { MangrovesFields } from '@/pages/national/adaptation-potential/mangroves/MangrovesFields';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function MangrovesCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.mangroves);
  const { shoreline, setShoreline, metric, setMetric, approach, setApproach } =
    useMangrovesLayerControls();

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={MANGROVES_TITLE}
      description={MANGROVES_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.mangroves} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <MangrovesFields
            shoreline={shoreline}
            onShorelineChange={setShoreline}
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
