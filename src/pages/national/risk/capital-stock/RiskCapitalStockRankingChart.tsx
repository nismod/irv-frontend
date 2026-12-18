import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import {
  capitalStockMixSegmentCaption,
  capitalStockMixTotalSummary,
} from '@/pages/national/exposure/capital-stock/capitalStockShare';
import { useRiskCapitalStockLayerControls } from '@/pages/national/risk/capital-stock/riskCapitalStockAtoms';
import {
  RISK_CAPITAL_STOCK_MIX_TOTAL_LABEL,
  riskCapitalStockMetricLabel,
} from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import { useRiskCapitalStockFill } from '@/pages/national/risk/capital-stock/useRiskCapitalStockFill';
import { useRiskCapitalStockMixByAdmId } from '@/pages/national/risk/capital-stock/useRiskCapitalStockMixByAdmId';
import {
  CAPITAL_STOCK_MIX_SEGMENTS,
  capitalStockAllowsRankingMix,
  capitalStockSectorLabel,
} from '@/pages/national/shared/controls/capitalStockSectors';
import {
  chartSubtitle,
  placeScopeSubtitle,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import {
  PartitionRankingChart,
  type PartitionRankingMagnitudeTooltipProps,
  type PartitionRankingMixTooltipProps,
} from '@/pages/national/shared/ranking/PartitionRankingChart';
import { rankedFillTooltip } from '@/pages/national/shared/ranking/rankedFillTooltip';
import { rankedMixTooltip } from '@/pages/national/shared/ranking/rankedMixTooltip';

type RiskCapitalStockRankingChartProps = {
  iso3: NationalIso3;
};

/**
 * Capital-stock risk ranking for Overview and Detail.
 * Magnitude is the map loss metric (`Loss` / `Average Annual Loss`). Return
 * period sits on the subtitle when the title is the generic `Loss` noun (AAL
 * already names the metric in the title). Mix is a categorical sector stack
 * of the same places — offered only for Total. Individual sectors stay
 * Magnitude-only. Mix legend is a read-only color key; sector changes stay
 * on the card. Total Mix tooltip labels region loss (`Total loss`), then
 * sector rows. Size dual + Mix captions come from the fill / shared USD Mix
 * helper.
 */
export function RiskCapitalStockRankingChart({ iso3 }: RiskCapitalStockRankingChartProps) {
  const seriesEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.riskCapitalStock);
  const { sector, riskMetric } = useRiskCapitalStockLayerControls();
  const capitalStock = useRiskCapitalStockFill(iso3);
  const { adminLevel } = useNationalAdminLevel();
  const mixAllowed = capitalStockAllowsRankingMix(sector);
  const mixByAdmId = useRiskCapitalStockMixByAdmId(iso3, seriesEnabled && mixAllowed);

  /** Total loss by place — Mix Total summary (Total is absolute-only). */
  const totalUsdByAdmId = useMemo(() => absoluteByAdmId(capitalStock.data), [capitalStock.data]);

  const MagnitudeTooltip = useMemo(() => {
    function RiskCapitalStockRankingTooltip({
      datum,
      rank,
    }: PartitionRankingMagnitudeTooltipProps) {
      return rankedFillTooltip(datum, capitalStock, rank);
    }

    return RiskCapitalStockRankingTooltip;
  }, [capitalStock]);

  const MixTooltip = useMemo(() => {
    function RiskCapitalStockMixTooltip({ datum, rank }: PartitionRankingMixTooltipProps) {
      const summary = capitalStockMixTotalSummary({
        absoluteUsd: totalUsdByAdmId.get(datum.id),
        label: RISK_CAPITAL_STOCK_MIX_TOTAL_LABEL,
      });
      const parts = mixByAdmId.partsByAdmId.get(datum.id);

      return rankedMixTooltip(datum, {
        rank,
        summaryLabel: summary?.label,
        summaryValue: summary?.value,
        formatSegmentValue: (sharePercent, _item, segmentId) => {
          const part = parts?.find((entry) => entry.id === segmentId);
          return capitalStockMixSegmentCaption({
            sharePercent,
            absoluteUsd: part?.value ?? null,
          });
        },
      });
    }

    return RiskCapitalStockMixTooltip;
  }, [mixByAdmId.partsByAdmId, totalUsdByAdmId]);

  return (
    <PartitionRankingChart
      iso3={iso3}
      title={capitalStock.sliceLabel}
      subtitlePrefix={chartSubtitle(
        placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
        ...(riskMetric !== 'average_annual_loss_protected'
          ? [riskCapitalStockMetricLabel(riskMetric)]
          : []),
        capitalStockSectorLabel(sector),
      )}
      fill={{
        data: capitalStock.data,
        scale: capitalStock.scale,
        formatValue: capitalStock.formatValue,
        formatBarEnd: capitalStock.formatBarEnd,
        sizeLegendLabel: capitalStock.sizeLegendLabel,
        isFetching: capitalStock.isFetching || mixByAdmId.isFetching,
        isError: capitalStock.isError,
      }}
      mix={
        mixAllowed
          ? {
              segments: CAPITAL_STOCK_MIX_SEGMENTS,
              ...mixByAdmId,
            }
          : undefined
      }
      MagnitudeTooltip={MagnitudeTooltip}
      MixTooltip={mixAllowed ? MixTooltip : undefined}
    />
  );
}
