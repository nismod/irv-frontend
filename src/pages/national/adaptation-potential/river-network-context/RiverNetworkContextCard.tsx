import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import { useRiverNetworkContextLayerControls } from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextAtoms';
import {
  RIVER_NETWORK_CONTEXT_DESCRIPTION,
  RIVER_NETWORK_CONTEXT_TITLE,
} from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextCopy';
import { RiverNetworkContextFields } from '@/pages/national/adaptation-potential/river-network-context/RiverNetworkContextFields';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function RiverNetworkContextCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.riverNetworkContext);
  const { urbanisation, setUrbanisation } = useRiverNetworkContextLayerControls();

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={RIVER_NETWORK_CONTEXT_TITLE}
      description={RIVER_NETWORK_CONTEXT_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.riverNetworkContext} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <RiverNetworkContextFields
            urbanisation={urbanisation}
            onUrbanisationChange={setUrbanisation}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
