import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { useRoadsLayerControls } from '@/pages/national/exposure/roads/roadsAtoms';
import { ROADS_DESCRIPTION, ROADS_TITLE } from '@/pages/national/exposure/roads/roadsCopy';
import { RoadsFields } from '@/pages/national/exposure/roads/RoadsFields';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function RoadsCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const roads = useNationalLayerVisibility(NATIONAL_LAYER_IDS.roads);
  const { roadClass, setRoadClass } = useRoadsLayerControls();

  return (
    <VisibilityCard
      visible={roads.visible}
      onVisibleChange={roads.onVisibleChange}
      title={ROADS_TITLE}
      description={ROADS_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.roads} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <RoadsFields roadClass={roadClass} onRoadClassChange={setRoadClass} />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
