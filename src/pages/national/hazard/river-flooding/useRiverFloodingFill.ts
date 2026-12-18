import { useCallback, useMemo } from 'react';

import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { useRiverFloodingLayerControls } from '@/pages/national/hazard/river-flooding/riverFloodingAtoms';
import {
  riverFloodSizeLegendLabel,
  riverFloodSliceLabel,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { riverFloodValueFormatter } from '@/pages/national/hazard/river-flooding/riverFloodingFormat';
import {
  riverFloodExtentCounterpartMetric,
  riverFloodShowsSizeDual,
  riverFloodSizeDualReadout,
} from '@/pages/national/hazard/river-flooding/riverFloodingTooltipCopy';
import { useRiverFloodingMetrics } from '@/pages/national/hazard/river-flooding/useRiverFloodingMetrics';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import type { NationalFillSizeDualReadout } from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type RiverFloodingFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  sliceLabel: string;
  sizeLegendLabel: string;
  /** True when the metric is area flooded (%), false for area km² and depth. */
  isPercentage: boolean;
  /**
   * Size dual for Flooded Area ↔ Percent Flooded. Omit for depth metrics.
   */
  sizeDualReadout?: NationalFillSizeDualReadout;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * River flooding encoding for the shared country choropleth.
 * Reads card session (return period, metric) and the metrics query.
 * Extent metrics also load the linked twin for Size dual readouts.
 * Polygons stay on `useNationalGeography`.
 */
export function useRiverFloodingFill(iso3: NationalIso3): RiverFloodingFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.riverFlooding);
  const { adminLevel } = useNationalAdminLevel();
  const { returnPeriod, metric } = useRiverFloodingLayerControls();
  const showsSizeDual = riverFloodShowsSizeDual(metric);
  const counterpartMetric = riverFloodExtentCounterpartMetric(metric);
  const metrics = useRiverFloodingMetrics(iso3, adminLevel, returnPeriod, metric, fillEnabled);
  const counterpartMetrics = useRiverFloodingMetrics(
    iso3,
    adminLevel,
    returnPeriod,
    // Hook args stay stable when dual is off; query is disabled below.
    counterpartMetric ?? 'flooded_area',
    fillEnabled && counterpartMetric != null,
  );
  const regions = metrics.data?.regions;
  const data = useMemo(() => regions ?? [], [regions]);
  const isPercentage = metric === 'area_flooded_percentage';
  const formatValue = riverFloodValueFormatter(metric);
  const counterpartRegions = counterpartMetrics.data?.regions;
  const counterpartByAdmId = useMemo(
    () => absoluteByAdmId(counterpartRegions ?? []),
    [counterpartRegions],
  );

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    return buildSequentialColorScale(values);
  }, [data]);

  const readoutForAdmId = useCallback(
    (admId: string, value: number) => {
      if (!showsSizeDual) {
        return null;
      }
      return riverFloodSizeDualReadout({
        isPercentage,
        value,
        counterpart: counterpartByAdmId.get(admId),
      });
    },
    [counterpartByAdmId, isPercentage, showsSizeDual],
  );

  const sizeDualReadout = useMemo((): NationalFillSizeDualReadout | undefined => {
    if (!showsSizeDual) {
      return undefined;
    }
    return { readoutForAdmId };
  }, [readoutForAdmId, showsSizeDual]);

  const sizeLegendLabel = riverFloodSizeLegendLabel(metric);

  return {
    data,
    scale,
    formatValue,
    // Map/rank units come from `sizeLegendLabel` via `mapInlineUnit`.
    formatBarEnd: formatValue,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: riverFloodSliceLabel(metric),
    sizeLegendLabel,
    isPercentage,
    sizeDualReadout,
    // Pending tracks the active metric only — counterpart is cache-warm.
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}
