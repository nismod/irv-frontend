import type { ReactNode } from 'react';

import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import {
  EXISTING_FLOOD_PROTECTION_DESCRIPTION,
  EXISTING_FLOOD_PROTECTION_TITLE,
} from '@/pages/national/adaptation-potential/existing-flood-protection/existingFloodProtectionCopy';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerVisibility,
} from '@/pages/national/catalogue/nationalLayers';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';
import { NationalLayerResourceLinks } from '@/pages/national/stage/NationalLayerResourceLinks';

export function ExistingFloodProtectionCard({
  legend,
  busy,
  error,
}: {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NATIONAL_LAYER_IDS.existingFloodProtection);

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={EXISTING_FLOOD_PROTECTION_TITLE}
      description={EXISTING_FLOOD_PROTECTION_DESCRIPTION}
      headerLinks={
        <NationalLayerResourceLinks layerId={NATIONAL_LAYER_IDS.existingFloodProtection} />
      }
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    />
  );
}
