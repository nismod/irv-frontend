import type { ReactNode } from 'react';

import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

import { NETWORK_LAYER_ID, type NetworkCard } from '@/pages/national/exposure/network/networkCard';
import { NationalLayerResourceLinks } from '@/pages/national/NationalLayerResourceLinks';
import { useNationalLayerVisibility } from '@/pages/national/nationalLayers';
import { NATIONAL_SERIES_ERROR } from '@/pages/national/shared/series/nationalSeriesStatus';

/**
 * Visibility-only network length card (rail or power). No slice controls —
 * the table is a single km series per card.
 */
export function NetworkLengthCard({
  card,
  title,
  description,
  legend,
  busy,
  error,
}: {
  card: NetworkCard;
  title: string;
  description: string;
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
}) {
  const layer = useNationalLayerVisibility(NETWORK_LAYER_ID[card]);

  return (
    <VisibilityCard
      visible={layer.visible}
      onVisibleChange={layer.onVisibleChange}
      title={title}
      description={description}
      headerLinks={<NationalLayerResourceLinks layerId={NETWORK_LAYER_ID[card]} />}
      busy={busy}
      error={error}
      errorDetail={NATIONAL_SERIES_ERROR}
      detail={legend}
    />
  );
}
