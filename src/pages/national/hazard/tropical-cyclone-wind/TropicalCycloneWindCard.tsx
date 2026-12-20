import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { useTropicalCycloneWindLayerControls } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindAtoms';
import {
  TROPICAL_CYCLONE_WIND_DESCRIPTION,
  TROPICAL_CYCLONE_WIND_TITLE,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { TropicalCycloneWindFields } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindFields';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function TropicalCycloneWindCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const wind = useNationalLayerVisibility(NATIONAL_LAYER_IDS.tropicalCycloneWind);
  const { returnPeriod, setReturnPeriod, threshold, setThreshold, displayMode, setDisplayMode } =
    useTropicalCycloneWindLayerControls();

  return (
    <VisibilityCard
      visible={wind.visible}
      onVisibleChange={wind.onVisibleChange}
      title={TROPICAL_CYCLONE_WIND_TITLE}
      description={TROPICAL_CYCLONE_WIND_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.tropicalCycloneWind} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <TropicalCycloneWindFields
            returnPeriod={returnPeriod}
            onReturnPeriodChange={setReturnPeriod}
            threshold={threshold}
            onThresholdChange={setThreshold}
            displayMode={displayMode}
            onDisplayModeChange={setDisplayMode}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
