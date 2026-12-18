import { useCallback, useMemo } from 'react';

import { absoluteShareSizeDualReadout } from '@/lib/playfair/legend/panel/sizeDualCaptions';
import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { useRiskCapitalStockLayerControls } from '@/pages/national/risk/capital-stock/riskCapitalStockAtoms';
import {
  riskCapitalStockSizeLegendLabel,
  riskCapitalStockSliceLabel,
} from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import { useRiskCapitalStockMetrics } from '@/pages/national/risk/capital-stock/useRiskCapitalStockMetrics';
import { useRiskCapitalStockShareByAdmId } from '@/pages/national/risk/capital-stock/useRiskCapitalStockShareByAdmId';
import { capitalStockShowsShareOfTotal } from '@/pages/national/shared/controls/capitalStockSectors';
import { peoplePercentFormatter } from '@/pages/national/shared/format/peopleFormat';
import { compactUsdFormatter, longUsdFormatter } from '@/pages/national/shared/format/usdFormat';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillSizeDualReadout } from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type RiskCapitalStockFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  /** Same label as the in-card legend. */
  sliceLabel: string;
  /** Ranking size legend. The title says when the loss is annual. */
  sizeLegendLabel: string;
  /** Size dual for subset sectors; omit for total. */
  sizeDualReadout?: NationalFillSizeDualReadout;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Capital-stock risk encoding for the shared country choropleth.
 * Sector and metric drive the map and ranking. Color scale is observed
 * min–max, zeros included. There is no percentage series.
 * Owns Size dual readouts for subset sectors (share of total).
 */
export function useRiskCapitalStockFill(iso3: NationalIso3): RiskCapitalStockFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.riskCapitalStock);
  const { adminLevel } = useNationalAdminLevel();
  const { sector, riskMetric } = useRiskCapitalStockLayerControls();
  const showsShareOfTotal = capitalStockShowsShareOfTotal(sector);
  const metrics = useRiskCapitalStockMetrics(iso3, adminLevel, sector, riskMetric, fillEnabled);
  const shareByAdmId = useRiskCapitalStockShareByAdmId(iso3, fillEnabled && showsShareOfTotal);
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const sliceLabel = riskCapitalStockSliceLabel(riskMetric);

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
      if (!showsShareOfTotal) {
        return null;
      }
      return absoluteShareSizeDualReadout({
        value,
        total: shareByAdmId.totalByAdmId.get(admId),
        formatValue: compactUsdFormatter,
        formatShare: peoplePercentFormatter,
      });
    },
    [shareByAdmId.totalByAdmId, showsShareOfTotal],
  );

  const sizeDualReadout = useMemo((): NationalFillSizeDualReadout | undefined => {
    if (!showsShareOfTotal) {
      return undefined;
    }
    return { readoutForAdmId };
  }, [readoutForAdmId, showsShareOfTotal]);

  const pending = nationalFillQueryPending(fillEnabled, metrics);

  return {
    data,
    scale,
    formatValue: compactUsdFormatter,
    formatBarEnd: compactUsdFormatter,
    formatCalloutValue: longUsdFormatter,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel,
    sizeLegendLabel: riskCapitalStockSizeLegendLabel(riskMetric),
    sizeDualReadout,
    ...pending,
    isFetching: pending.isFetching || shareByAdmId.isFetching,
  };
}
