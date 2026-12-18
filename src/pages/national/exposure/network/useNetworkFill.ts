import { useMemo } from 'react';

import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalLayerSeriesEnabled } from '@/pages/national/catalogue/nationalLayers';
import { NETWORK_LAYER_ID, type NetworkCard } from '@/pages/national/exposure/network/networkCard';
import {
  NETWORK_UNIT_LABEL,
  networkSliceLabel,
} from '@/pages/national/exposure/network/networkCopy';
import { useNetworkMetrics } from '@/pages/national/exposure/network/useNetworkMetrics';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { compactKmFormatter, kmFormatter } from '@/pages/national/shared/format/kmFormat';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type NetworkFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  sliceLabel: string;
  sizeLegendLabel: string;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Network-length encoding for the shared country choropleth.
 * Reads fill-query enablement and the metrics query for one card (rail or power).
 * Polygons stay on `useNationalGeography`.
 * Non-negative scale keeps published zeros (common for rail) on the map.
 */
export function useNetworkFill(card: NetworkCard, iso3: NationalIso3): NetworkFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NETWORK_LAYER_ID[card]);
  const { adminLevel } = useNationalAdminLevel();
  const metrics = useNetworkMetrics(card, iso3, adminLevel, fillEnabled);
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    // Published zeros are real (e.g. no rail). Positive filter would drop them.
    return buildSequentialColorScale(values, {
      domainSpec: {
        kind: 'continuous',
        mode: 'observed',
        filter: 'non-negative',
      },
    });
  }, [data]);

  return {
    data,
    scale,
    formatValue: kmFormatter,
    formatBarEnd: compactKmFormatter,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: networkSliceLabel(card),
    sizeLegendLabel: NETWORK_UNIT_LABEL,
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}

/** Rail network-length choropleth. */
export function useRailFill(iso3: NationalIso3): NetworkFill {
  return useNetworkFill('rail', iso3);
}

/** Power network-length choropleth. */
export function usePowerFill(iso3: NationalIso3): NetworkFill {
  return useNetworkFill('power', iso3);
}
