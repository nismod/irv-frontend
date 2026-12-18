import type { ReactNode } from 'react';

import { ExpandableCardSections } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardSections';
import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { useCapitalStockLayerControls } from '@/pages/national/exposure/capital-stock/capitalStockAtoms';
import {
  CAPITAL_STOCK_DESCRIPTION,
  CAPITAL_STOCK_TITLE,
} from '@/pages/national/exposure/capital-stock/capitalStockCopy';
import { CapitalStockFields } from '@/pages/national/exposure/capital-stock/CapitalStockFields';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function CapitalStockCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const capitalStock = useNationalLayerVisibility(NATIONAL_LAYER_IDS.capitalStock);
  const { sector, setSector, displayMode, setDisplayMode } = useCapitalStockLayerControls();

  return (
    <VisibilityCard
      visible={capitalStock.visible}
      onVisibleChange={capitalStock.onVisibleChange}
      title={CAPITAL_STOCK_TITLE}
      description={CAPITAL_STOCK_DESCRIPTION}
      headerLinks={<NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.capitalStock} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    >
      <ExpandableCardSections>
        <ExpandableCardSections.Section>
          <CapitalStockFields
            sector={sector}
            onSectorChange={setSector}
            displayMode={displayMode}
            onDisplayModeChange={setDisplayMode}
          />
        </ExpandableCardSections.Section>
      </ExpandableCardSections>
    </VisibilityCard>
  );
}
