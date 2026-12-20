import { useCallback, useMemo } from 'react';

import { shareOfTotalPercent } from '@/lib/playfair/charts/shared/shareOfTotal';
import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { useCapitalStockLayerControls } from '@/pages/national/exposure/capital-stock/capitalStockAtoms';
import {
  CAPITAL_STOCK_TITLE,
  capitalStockSizeLegendLabel,
} from '@/pages/national/exposure/capital-stock/capitalStockCopy';
import { capitalStockSizeDualReadout } from '@/pages/national/exposure/capital-stock/capitalStockShare';
import { capitalStockQueryDisplayMode } from '@/pages/national/exposure/capital-stock/fetchCapitalStock';
import { useCapitalStockMetrics } from '@/pages/national/exposure/capital-stock/useCapitalStockMetrics';
import { useCapitalStockShareByAdmId } from '@/pages/national/exposure/capital-stock/useCapitalStockShareByAdmId';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import {
  isNationalQueryPending,
  type NationalQueryPendingInput,
} from '@/pages/national/loading/nationalQueryPending';
import { capitalStockShowsShareOfTotal } from '@/pages/national/shared/controls/capitalStockSectors';
import { peoplePercentFormatter } from '@/pages/national/shared/format/peopleFormat';
import { compactUsdFormatter, longUsdFormatter } from '@/pages/national/shared/format/usdFormat';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillSizeDualReadout } from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type CapitalStockFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  /**
   * Measure-only title — always `CAPITAL_STOCK_TITLE`. Sector stays on the
   * ranking subtitle and card control.
   */
  sliceLabel: string;
  /**
   * Map hover/callout, color-legend paren, and ranking Size tip —
   * `capitalStockSizeLegendLabel` (`USD` / `%`).
   */
  sizeLegendLabel: string;
  /** True when the map metric is a 0–100 share of published total. */
  isPercentage: boolean;
  /**
   * Size dual for subset sectors (ranking, callout, map hover). Omit for Total.
   * Mix segments use mode-aware viz + muted parenthesis; Total Mix has a
   * separate USD summary under the place title (not this dual).
   */
  sizeDualReadout?: NationalFillSizeDualReadout;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Capital stock encoding for the shared country choropleth.
 * Reads card session (sector, display mode) and the metrics query.
 * Percentage mode is a client share of published total — the API is USD only.
 * Subset Size dual matches population unit-emphasis (viz + label + muted
 * counterpart). Polygons stay on `useNationalGeography`.
 */
export function useCapitalStockFill(iso3: NationalIso3): CapitalStockFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.capitalStock);
  const { adminLevel } = useNationalAdminLevel();
  const { sector, displayMode } = useCapitalStockLayerControls();
  const queryDisplayMode = capitalStockQueryDisplayMode(sector, displayMode);
  const isPercentage = queryDisplayMode === 'percentage';
  const showsShareOfTotal = capitalStockShowsShareOfTotal(sector);
  const metrics = useCapitalStockMetrics(iso3, adminLevel, sector, fillEnabled);
  const totalMetrics = useCapitalStockMetrics(
    iso3,
    adminLevel,
    'total',
    fillEnabled && isPercentage,
  );
  const shareByAdmId = useCapitalStockShareByAdmId(iso3, showsShareOfTotal);
  const sectorRegions = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const totalRegions = totalMetrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;

  const data = useMemo(() => {
    if (!isPercentage) {
      return sectorRegions;
    }
    const totalByAdmId = absoluteByAdmId(totalRegions);
    return sectorRegions.map((row) => ({
      ...row,
      value: shareOfTotalPercent(row.value, totalByAdmId.get(row.adm_id)),
    }));
  }, [isPercentage, sectorRegions, totalRegions]);

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    // Observed min–max so a 10% vs 18% slice still separates.
    return buildSequentialColorScale(values);
  }, [data]);

  const formatValue = isPercentage ? peoplePercentFormatter : compactUsdFormatter;
  const formatBarEnd = formatValue;
  const formatCalloutValue = isPercentage ? undefined : longUsdFormatter;
  const sizeLegendLabel = capitalStockSizeLegendLabel(isPercentage);

  const readoutForAdmId = useCallback(
    (admId: string, value: number) => {
      if (!showsShareOfTotal || sector === 'total') {
        return null;
      }
      return capitalStockSizeDualReadout({
        isPercentage,
        value,
        total: shareByAdmId.totalByAdmId.get(admId),
        absoluteSubset: shareByAdmId.absoluteSubsetByAdmId?.get(admId),
        formatValue,
      });
    },
    [
      formatValue,
      isPercentage,
      sector,
      shareByAdmId.absoluteSubsetByAdmId,
      shareByAdmId.totalByAdmId,
      showsShareOfTotal,
    ],
  );

  const sizeDualReadout = useMemo((): NationalFillSizeDualReadout | undefined => {
    if (!showsShareOfTotal) {
      return undefined;
    }
    return { readoutForAdmId };
  }, [readoutForAdmId, showsShareOfTotal]);

  const sectorPending = nationalFillQueryPending(fillEnabled, metrics);
  const totalBusy = fillEnabled && isPercentage && isNationalQueryPending(totalMetrics);

  return {
    data,
    scale,
    formatValue,
    formatBarEnd,
    formatCalloutValue,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: CAPITAL_STOCK_TITLE,
    sizeLegendLabel,
    isPercentage,
    sizeDualReadout,
    ...sectorPending,
    isFetching: sectorPending.isFetching || totalBusy || shareByAdmId.isFetching,
    isError: sectorPending.isError || (fillEnabled && isPercentage && totalMetrics.isError),
  };
}
