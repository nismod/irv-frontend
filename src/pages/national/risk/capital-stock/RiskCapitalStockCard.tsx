import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { useRiskCapitalStockLayerControls } from '@/pages/national/risk/capital-stock/riskCapitalStockAtoms';
import {
  RISK_CAPITAL_STOCK_DESCRIPTION,
  RISK_CAPITAL_STOCK_TITLE,
} from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import { RiskCapitalStockFields } from '@/pages/national/risk/capital-stock/RiskCapitalStockFields';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function RiskCapitalStockCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.riskCapitalStock);
  const { sector, setSector, riskMetric, setRiskMetric } = useRiskCapitalStockLayerControls();

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={RISK_CAPITAL_STOCK_TITLE}
      description={RISK_CAPITAL_STOCK_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.riskCapitalStock} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <RiskCapitalStockFields
            sector={sector}
            onSectorChange={setSector}
            riskMetric={riskMetric}
            onRiskMetricChange={setRiskMetric}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
