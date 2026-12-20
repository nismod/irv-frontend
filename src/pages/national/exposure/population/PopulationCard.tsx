import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { usePopulationLayerControls } from '@/pages/national/exposure/population/populationAtoms';
import {
  POPULATION_DESCRIPTION,
  POPULATION_TITLE,
} from '@/pages/national/exposure/population/populationCopy';
import { PopulationFields } from '@/pages/national/exposure/population/PopulationFields';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function PopulationCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const population = useNationalLayerVisibility(NATIONAL_LAYER_IDS.population);
  const { populationGroup, setPopulationGroup, displayMode, setDisplayMode } =
    usePopulationLayerControls();

  return (
    <VisibilityCard
      visible={population.visible}
      onVisibleChange={population.onVisibleChange}
      title={POPULATION_TITLE}
      description={POPULATION_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.population} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <PopulationFields
            populationGroup={populationGroup}
            onPopulationGroupChange={setPopulationGroup}
            displayMode={displayMode}
            onDisplayModeChange={setDisplayMode}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
