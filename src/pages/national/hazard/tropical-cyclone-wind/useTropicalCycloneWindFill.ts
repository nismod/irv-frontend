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
import { useTropicalCycloneWindLayerControls } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindAtoms';
import {
  tropicalCycloneWindSizeLegendLabel,
  tropicalCycloneWindSliceLabel,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { tropicalCycloneWindValueFormatter } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindFormat';
import {
  windCounterpartDisplayMode,
  windSizeDualReadout,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindTooltipCopy';
import { useTropicalCycloneWindMetrics } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindMetrics';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import type { NationalFillSizeDualReadout } from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type TropicalCycloneWindFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  sliceLabel: string;
  sizeLegendLabel: string;
  /** True when display mode is percentage (0–100 of subnational area). */
  isPercentage: boolean;
  /**
   * Size dual readout for ranking, map hover, and selection callout.
   * Mix does not use this — it needs raw counterpart magnitudes below.
   */
  sizeDualReadout: NationalFillSizeDualReadout;
  /**
   * Opposite display-mode magnitude by adm id. Ranking Mix region summary
   * only — Stage uses `sizeDualReadout` instead.
   */
  counterpartByAdmId: ReadonlyMap<string, number>;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Tropical cyclone wind encoding for the shared country choropleth.
 * Reads card session (RP, threshold, display mode) and the metrics query.
 * Also loads the opposite display mode for Size dual readouts.
 * Polygons stay on `useNationalGeography`.
 */
export function useTropicalCycloneWindFill(iso3: NationalIso3): TropicalCycloneWindFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.tropicalCycloneWind);
  const { adminLevel } = useNationalAdminLevel();
  const { returnPeriod, threshold, displayMode } = useTropicalCycloneWindLayerControls();
  const metrics = useTropicalCycloneWindMetrics(
    iso3,
    adminLevel,
    returnPeriod,
    threshold,
    displayMode,
    fillEnabled,
  );
  const counterpartMetrics = useTropicalCycloneWindMetrics(
    iso3,
    adminLevel,
    returnPeriod,
    threshold,
    windCounterpartDisplayMode(displayMode),
    fillEnabled,
  );
  const regions = metrics.data?.regions;
  const data = useMemo(() => regions ?? [], [regions]);
  const isPercentage = displayMode === 'percentage';
  const formatValue = tropicalCycloneWindValueFormatter(displayMode);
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
    // Published zeros are real (e.g. Kenya STORM wind). Positive filter would
    // drop them and collapse the card legend.
    return buildSequentialColorScale(values, {
      domainSpec: {
        kind: 'continuous',
        mode: 'observed',
        filter: 'non-negative',
      },
    });
  }, [data]);

  const readoutForAdmId = useCallback(
    (admId: string, value: number) =>
      windSizeDualReadout({
        isPercentage,
        value,
        counterpart: counterpartByAdmId.get(admId),
      }),
    [counterpartByAdmId, isPercentage],
  );

  const sizeDualReadout = useMemo(
    (): NationalFillSizeDualReadout => ({ readoutForAdmId }),
    [readoutForAdmId],
  );

  return {
    data,
    scale,
    formatValue,
    // Map/rank units come from `sizeLegendLabel` via `mapInlineUnit`.
    formatBarEnd: formatValue,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: tropicalCycloneWindSliceLabel(),
    sizeLegendLabel: tropicalCycloneWindSizeLegendLabel(displayMode),
    isPercentage,
    sizeDualReadout,
    counterpartByAdmId,
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}
