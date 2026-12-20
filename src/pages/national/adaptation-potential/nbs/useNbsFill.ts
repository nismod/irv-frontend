import { useMemo } from 'react';

import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';
import { BENEFIT_SEQUENTIAL_RAMP_ID } from '@/lib/playfair/scales/ramps/colorRampCatalog';

import { useMangrovesLayerControls } from '@/pages/national/adaptation-potential/mangroves/mangrovesAtoms';
import type { NbsSeriesDims } from '@/pages/national/adaptation-potential/nbs/fetchNbs';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import {
  nbsSizeLegendLabel,
  nbsSizeTipLabel,
  nbsSliceLabel,
} from '@/pages/national/adaptation-potential/nbs/nbsCopy';
import {
  nbsCalloutFormatter,
  nbsChartFormatter,
} from '@/pages/national/adaptation-potential/nbs/nbsFormat';
import { useNbsMetrics } from '@/pages/national/adaptation-potential/nbs/useNbsMetrics';
import { useRiverCatchmentRestorationLayerControls } from '@/pages/national/adaptation-potential/river-catchment-restoration/riverCatchmentRestorationAtoms';
import { useSlopeVegetationLayerControls } from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationAtoms';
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

export type NbsFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  sliceLabel: string;
  /** Map hover / callout unit (`km²` / `USD` / `tonnes`, or `""` for index). */
  sizeLegendLabel: string;
  /** Size & color tip when longer than the unit (biodiversity index name). */
  sizeTipLabel?: string;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/** Session dims for Slope Vegetation — approach only when metric is Cost. */
export function useSlopeVegetationDims(): NbsSeriesDims {
  const { metric, landUse, approach } = useSlopeVegetationLayerControls();
  return {
    metric,
    landUse,
    ...(metric === 'implementation_cost' ? { approach } : {}),
  };
}

/** Session dims for Mangroves — approach only when metric is Cost. */
export function useMangrovesDims(): NbsSeriesDims {
  const { metric, shoreline, approach } = useMangrovesLayerControls();
  return {
    metric,
    shoreline,
    ...(metric === 'implementation_cost' ? { approach } : {}),
  };
}

/** Session dims for River Catchment Restoration. */
export function useRiverCatchmentDims(): NbsSeriesDims {
  const { metric, approach } = useRiverCatchmentRestorationLayerControls();
  return {
    metric,
    ...(metric === 'implementation_cost' ? { approach } : {}),
  };
}

function useNbsFillWithDims(iso3: NationalIso3, card: NbsCardId, dims: NbsSeriesDims): NbsFill {
  const fillEnabled = useNationalLayerSeriesEnabled(card);
  const { adminLevel } = useNationalAdminLevel();
  const metrics = useNbsMetrics(card, iso3, adminLevel, dims, fillEnabled);
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const sizeLegendLabel = nbsSizeLegendLabel(dims.metric);
  const sizeTipLabel = nbsSizeTipLabel(dims.metric);

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    // Published zeros are real. A positive filter would leave the map empty.
    return buildSequentialColorScale(values, {
      rampId: dims.metric === 'implementation_cost' ? undefined : BENEFIT_SEQUENTIAL_RAMP_ID,
      domainSpec: {
        kind: 'continuous',
        mode: 'observed',
        filter: 'non-negative',
      },
    });
  }, [data, dims.metric]);

  const formatValue = nbsChartFormatter(dims.metric);
  return {
    data,
    scale,
    formatValue,
    formatBarEnd: formatValue,
    formatCalloutValue: nbsCalloutFormatter(dims.metric),
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: nbsSliceLabel(dims.metric),
    sizeLegendLabel,
    sizeTipLabel,
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}

/** Slope Vegetation choropleth encoding. */
export function useSlopeVegetationFill(iso3: NationalIso3): NbsFill {
  return useNbsFillWithDims(iso3, NATIONAL_LAYER_IDS.slopeVegetation, useSlopeVegetationDims());
}

/** Mangroves choropleth encoding. */
export function useMangrovesFill(iso3: NationalIso3): NbsFill {
  return useNbsFillWithDims(iso3, NATIONAL_LAYER_IDS.mangroves, useMangrovesDims());
}

/** River Catchment Restoration choropleth encoding. */
export function useRiverCatchmentFill(iso3: NationalIso3): NbsFill {
  return useNbsFillWithDims(
    iso3,
    NATIONAL_LAYER_IDS.riverCatchmentRestoration,
    useRiverCatchmentDims(),
  );
}
