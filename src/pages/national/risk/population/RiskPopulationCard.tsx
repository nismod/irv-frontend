import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { useRiskPopulationLayerControls } from '@/pages/national/risk/population/riskPopulationAtoms';
import {
  RISK_POPULATION_DESCRIPTION,
  RISK_POPULATION_TITLE,
} from '@/pages/national/risk/population/riskPopulationCopy';
import { RiskPopulationFields } from '@/pages/national/risk/population/RiskPopulationFields';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

/**
 * Population Exposure card. Fields live in `RiskPopulationFields`, shared
 * with the Overview controls panel.
 */
export function RiskPopulationCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.riskPopulation);
  const {
    populationLayer,
    setPopulationLayer,
    wealthGroup,
    setWealthGroup,
    populationGroup,
    setPopulationGroup,
    riskMetric,
    setRiskMetric,
  } = useRiskPopulationLayerControls();

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={RISK_POPULATION_TITLE}
      description={RISK_POPULATION_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.riskPopulation} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <RiskPopulationFields
            populationLayer={populationLayer}
            onPopulationLayerChange={setPopulationLayer}
            wealthGroup={wealthGroup}
            onWealthGroupChange={setWealthGroup}
            populationGroup={populationGroup}
            onPopulationGroupChange={setPopulationGroup}
            riskMetric={riskMetric}
            onRiskMetricChange={setRiskMetric}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
