import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useCapitalStockLayerControls } from '@/pages/national/exposure/capital-stock/capitalStockAtoms';
import {
  capitalStockMixSegmentCaption,
  capitalStockMixTotalSummary,
} from '@/pages/national/exposure/capital-stock/capitalStockShare';
import { useCapitalStockFill } from '@/pages/national/exposure/capital-stock/useCapitalStockFill';
import { useCapitalStockMixByAdmId } from '@/pages/national/exposure/capital-stock/useCapitalStockMixByAdmId';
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

type CapitalStockRankingChartProps = {
  iso3: NationalIso3;
};

/**
 * Capital stock rankings for Overview and Detail.
 * Magnitude is the map metric. Mix is a categorical sector stack of the same
 * places — offered only for Total. Individual sectors stay Magnitude-only.
 *
 * Mix legend is a read-only color key; sector changes stay on the card.
 * Tooltips: Size is viz + rank (callout/map keep muted counterpart). Total Mix
 * shows a compact USD summary under the title; Mix segments are absolute USD
 * + muted composition share (not display-mode flip).
 */
export function CapitalStockRankingChart({ iso3 }: CapitalStockRankingChartProps) {
  const capitalStock = useCapitalStockFill(iso3);
  const { sector } = useCapitalStockLayerControls();
  const { adminLevel } = useNationalAdminLevel();
  const mixAllowed = capitalStockAllowsRankingMix(sector);
  const mixByAdmId = useCapitalStockMixByAdmId(iso3, mixAllowed);

  /** Total USD by place — Mix Total summary (Total is absolute-only). */
  const totalUsdByAdmId = useMemo(() => absoluteByAdmId(capitalStock.data), [capitalStock.data]);

  const MagnitudeTooltip = useMemo(() => {
    function CapitalStockRankingTooltip({ datum, rank }: PartitionRankingMagnitudeTooltipProps) {
      return rankedFillTooltip(datum, capitalStock, rank);
    }

    return CapitalStockRankingTooltip;
  }, [capitalStock]);

  const MixTooltip = useMemo(() => {
    function CapitalStockMixTooltip({ datum, rank }: PartitionRankingMixTooltipProps) {
      const summary = capitalStockMixTotalSummary({
        absoluteUsd: totalUsdByAdmId.get(datum.id),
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

    return CapitalStockMixTooltip;
  }, [mixByAdmId.partsByAdmId, totalUsdByAdmId]);

  return (
    <PartitionRankingChart
      iso3={iso3}
      title={capitalStock.sliceLabel}
      subtitlePrefix={chartSubtitle(
        placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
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
        isPercentage: capitalStock.isPercentage,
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
