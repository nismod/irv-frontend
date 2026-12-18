import { useMemo, useState } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import {
  buildRankedBarItems,
  rankingSortCopy,
  type RankingDirection,
} from '@/lib/playfair/charts/band/bar/buildRankedBarItems';
import { RankedBarExpandControl } from '@/lib/playfair/charts/band/bar/RankedBarExpandControl';
import { RankedBarSortCaption } from '@/lib/playfair/charts/band/bar/RankedBarSortButton';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { ChartViewCaption } from '@/lib/playfair/charts/shared/ChartViewCaption';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { formatRankSuffix } from '@/lib/playfair/charts/tooltip/presets/formatRankSuffix';
import { StatCell } from '@/lib/playfair/figure/StatCell';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import { useNationalGeography } from '@/pages/national/boundaries/useNationalGeography';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { NetworkCard } from '@/pages/national/exposure/network/networkCard';
import { networkTotalCellInfo } from '@/pages/national/exposure/network/networkCopy';
import {
  buildNetworkProfileCell,
  networkProfileCellLabel,
  networkProfilePendingCell,
} from '@/pages/national/exposure/network/networkProfile';
import { useNetworkFill } from '@/pages/national/exposure/network/useNetworkFill';
import { useNetworkProfile } from '@/pages/national/exposure/network/useNetworkProfile';
import { isNationalQueryPending } from '@/pages/national/loading/nationalQueryPending';
import { profileAdmId } from '@/pages/national/shared/profile/profileAdmId';
import {
  chartSubtitle,
  placeScopeSubtitle,
  rankingChartTitle,
} from '@/pages/national/shared/profile/profileBlockTitle';
import {
  NO_DATA_LABEL,
  PROFILE_PENDING_VALUE,
  profileFigureUnit,
} from '@/pages/national/shared/profile/profileCellLabels';
import { rankedBarTooltip } from '@/pages/national/shared/ranking/rankedBarTooltip';
import { rankingChartItems } from '@/pages/national/shared/ranking/rankingChartItems';
import { rankingMagnitudeHoldKey } from '@/pages/national/shared/ranking/rankingHoldKey';
import { toRankedBarRows } from '@/pages/national/shared/ranking/toRankedBarRows';
import { useHeldRankingPaint } from '@/pages/national/shared/ranking/useHeldRankingPaint';
import { useRankingInteraction } from '@/pages/national/shared/ranking/useRankingInteraction';
import {
  NATIONAL_SERIES_ERROR,
  nationalSeriesEmptyState,
} from '@/pages/national/shared/series/nationalSeriesStatus';

type NetworkRankingChartProps = {
  card: NetworkCard;
  iso3: NationalIso3;
};

/**
 * Network-length rankings for Overview and Detail.
 * Bars match the map fill. Thin series — no share captions and no separate
 * profile tile: admin0 Total (`Total Rail` / `Total Power`) sits on
 * `ChartSection.figures` as an inline StatCell. Ranking window and pin come
 * from `NationalFigureScope` via `useRankingInteraction`.
 */
export function NetworkRankingChart({ card, iso3 }: NetworkRankingChartProps) {
  const network = useNetworkFill(card, iso3);
  const geography = useNationalGeography(iso3);
  const { adminLevel } = useNationalAdminLevel();
  const nationalAdmId = profileAdmId(iso3, null);
  const nationalProfile = useNetworkProfile(card, iso3, nationalAdmId, true);
  const nationalData =
    nationalProfile.data != null && nationalProfile.data.adm_id === nationalAdmId
      ? nationalProfile.data
      : undefined;
  const nationalPending =
    nationalData == null && (nationalProfile.isPending || nationalProfile.isFetching);
  const cellLabel = networkProfileCellLabel(card);
  const lengthCell = nationalData
    ? buildNetworkProfileCell(nationalData.length, cellLabel)
    : networkProfilePendingCell(cellLabel);
  const {
    limit,
    expandable,
    expandLimit,
    highlightedId,
    selectedId,
    onHighlightChange,
    onItemSelect,
    clearSelection,
  } = useRankingInteraction();
  const [direction, setDirection] = useState<RankingDirection>('highest');
  const [expanded, setExpanded] = useState(false);
  const paintExpanded = expandable && expanded;

  const ranked = useMemo(
    () =>
      buildRankedBarItems({
        rows: toRankedBarRows(network.data),
        scale: network.scale,
        direction,
        limit,
        expanded: paintExpanded,
        expandLimit,
        pinnedId: selectedId ?? undefined,
      }),
    [direction, expandLimit, limit, network.data, network.scale, paintExpanded, selectedId],
  );

  const formatValue = network.formatValue;
  const formatBarEnd = network.formatBarEnd;
  const geographyPending = isNationalQueryPending(geography);
  const error = network.isError || geography.isError;
  const hold = useHeldRankingPaint({
    holdKey: rankingMagnitudeHoldKey({
      iso3,
      adminLevel,
      sizeLegendLabel: network.sizeLegendLabel,
      encoding: card,
    }),
    isFetching: network.isFetching || geographyPending,
    isError: error,
    value: ranked,
    isCoherent: (v) => v.items.length > 0,
  });
  const busy = hold.busy;
  const paint = hold.value;
  const hasItems = paint.items.length > 0;
  const emptyState = nationalSeriesEmptyState({
    isFetching: busy,
    isError: error,
  });
  const mapInteractive = !busy && !error;

  const RankedTooltipContent = useMemo(() => {
    function NetworkRankingTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return rankedBarTooltip(datum, {
        formatValue,
        sizeLegendLabel: network.sizeLegendLabel,
        rank: paint.rankById.get(datum.id),
      });
    }

    return NetworkRankingTooltip;
  }, [formatValue, network.sizeLegendLabel, paint.rankById]);

  const title = rankingChartTitle(network.sliceLabel);
  const sortCopy = rankingSortCopy({
    truncated: paint.truncated,
    direction,
    limit: paint.paintLimit,
  });
  const geographyLabel = chartSubtitle(
    placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
  );
  const view = (
    <ChartViewCaption>
      <RankedBarSortCaption
        sortCopy={sortCopy}
        direction={direction}
        onDirectionChange={setDirection}
        showSort={hasItems}
      />
    </ChartViewCaption>
  );

  const selectedLegendItem = selectedId
    ? paint.items.find((item) => item.id === selectedId)
    : undefined;
  const selectedRank = selectedLegendItem ? paint.rankById.get(selectedLegendItem.id) : undefined;

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={geographyLabel}
        view={view}
        busy={busy}
        error={error}
        errorDetail={NATIONAL_SERIES_ERROR}
        figures={
          <dl className="m-0 w-fit">
            <StatCell
              layout="inline"
              label={lengthCell.label}
              info={networkTotalCellInfo(card)}
              value={
                nationalPending ? PROFILE_PENDING_VALUE : (lengthCell.valueText ?? NO_DATA_LABEL)
              }
              unit={profileFigureUnit(
                lengthCell.unit,
                nationalPending ? null : lengthCell.valueText,
              )}
            />
          </dl>
        }
        legend={
          <ChartLegendSizeItem sizeLabel={network.sizeLegendLabel} color={paint.items[0]?.color} />
        }
        selected={
          clearSelection != null ? (
            <ChartSelectedCaption
              valueLabel={selectedLegendItem?.label}
              valueSuffix={formatRankSuffix(selectedRank)}
              onDismiss={clearSelection}
            />
          ) : undefined
        }
        footer={
          expandable && paint.overLimit ? (
            <RankedBarExpandControl
              expanded={expanded}
              expandKind={paint.expandKind}
              onExpandedChange={setExpanded}
            />
          ) : null
        }
      >
        <BarChart
          orientation="horizontal"
          items={rankingChartItems({
            busy,
            error,
            items: paint.items,
            regionCount: geographyPending ? null : geography.outlineRows.length,
          })}
          formatValue={formatBarEnd}
          ariaLabel={title}
          highlightedId={highlightedId}
          selectedId={selectedId}
          onHighlightChange={mapInteractive ? onHighlightChange : undefined}
          onItemSelect={mapInteractive ? onItemSelect : undefined}
          TooltipContent={busy ? undefined : RankedTooltipContent}
          emptyState={emptyState}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
