import { useMemo } from 'react';

import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';
import { BENEFIT_SEQUENTIAL_RAMP_ID } from '@/lib/playfair/scales/ramps/colorRampCatalog';

import type { FloodSeriesDims } from '@/pages/national/adaptation-potential/flood/fetchFlood';
import type { FloodCardId } from '@/pages/national/adaptation-potential/flood/floodCard';
import {
  floodSizeLegendLabel,
  floodSliceLabel,
} from '@/pages/national/adaptation-potential/flood/floodCopy';
import {
  floodBarEndFormatter,
  floodValueFormatter,
} from '@/pages/national/adaptation-potential/flood/floodFormat';
import { useFloodMetrics } from '@/pages/national/adaptation-potential/flood/useFloodMetrics';
import { useRiverNetworkContextLayerControls } from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextAtoms';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type FloodFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  sliceLabel: string;
  sizeLegendLabel: string;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/** Session dims for River Network Context. */
export function useRiverNetworkDims(): FloodSeriesDims {
  const { urbanisation } = useRiverNetworkContextLayerControls();
  return { urbanisation };
}

function useFloodFillWithDims(
  iso3: NationalIso3,
  card: FloodCardId,
  dims: FloodSeriesDims,
): FloodFill {
  const fillEnabled = useNationalLayerSeriesEnabled(card);
  const { adminLevel } = useNationalAdminLevel();
  const metrics = useFloodMetrics(card, iso3, adminLevel, dims, fillEnabled);
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const sizeLegendLabel = floodSizeLegendLabel(card);

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    // Published zeros are real. A positive filter would leave the map empty.
    return buildSequentialColorScale(values, {
      rampId: BENEFIT_SEQUENTIAL_RAMP_ID,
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
    formatValue: floodValueFormatter(card),
    formatBarEnd: floodBarEndFormatter(card),
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: floodSliceLabel(card),
    sizeLegendLabel,
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}

/** Existing Flood Protection choropleth encoding (years). */
export function useFloodProtectionFill(iso3: NationalIso3): FloodFill {
  return useFloodFillWithDims(iso3, NATIONAL_LAYER_IDS.existingFloodProtection, {});
}

/** River Network Context choropleth encoding (km × urbanisation). */
export function useRiverNetworkFill(iso3: NationalIso3): FloodFill {
  return useFloodFillWithDims(iso3, NATIONAL_LAYER_IDS.riverNetworkContext, useRiverNetworkDims());
}
