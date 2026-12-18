import { useMemo, useState, type ComponentType, type ReactNode } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import {
  buildRankedBarItems,
  rankingSortCopy,
  type RankingDirection,
} from '@/lib/playfair/charts/band/bar/buildRankedBarItems';
import { RankedBarExpandControl } from '@/lib/playfair/charts/band/bar/RankedBarExpandControl';
import { rankedBarPercentAxis } from '@/lib/playfair/charts/band/bar/rankedBarPercentScale';
import { RankedBarSortCaption } from '@/lib/playfair/charts/band/bar/RankedBarSortButton';
import { RankedMixCaption } from '@/lib/playfair/charts/band/bar/RankedMixCaption';
import {
  buildRankedStackedBarItems,
  emptyRankedStackedBarItems,
} from '@/lib/playfair/charts/band/stacked/buildRankedStackedBarItems';
import { StackedBarChart } from '@/lib/playfair/charts/band/stacked/StackedBarChart';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { ChartViewCaption } from '@/lib/playfair/charts/shared/ChartViewCaption';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem, StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { formatRankSuffix } from '@/lib/playfair/charts/tooltip/presets/formatRankSuffix';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';
import { ChartLegendEndLabelItem } from '@/lib/playfair/legend/panel/ChartLegendEndLabelItem';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';
import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalGeography } from '@/pages/national/boundaries/useNationalGeography';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { isNationalQueryPending } from '@/pages/national/loading/nationalQueryPending';
import { peoplePercentFormatter } from '@/pages/national/shared/format/peopleFormat';
import { rankingChartTitle } from '@/pages/national/shared/profile/profileBlockTitle';
import { rankedMixEndLabel } from '@/pages/national/shared/ranking/rankedMixEndLabel';
import { rankedMixLegend } from '@/pages/national/shared/ranking/rankedMixLegend';
import { rankedMixTooltip } from '@/pages/national/shared/ranking/rankedMixTooltip';
import {
  rankingChartItems,
  rankingStackedChartItems,
} from '@/pages/national/shared/ranking/rankingChartItems';
import {
  rankingMagnitudeHoldKey,
  rankingMixHoldKey,
} from '@/pages/national/shared/ranking/rankingHoldKey';
import type { RankingMix } from '@/pages/national/shared/ranking/rankingMix';
import { RankingViewPlots } from '@/pages/national/shared/ranking/rankingViewPlots';
import { toRankedBarRows } from '@/pages/national/shared/ranking/toRankedBarRows';
import { toRankedStackRows } from '@/pages/national/shared/ranking/toRankedStackRows';
import { useHeldRankingPaint } from '@/pages/national/shared/ranking/useHeldRankingPaint';
import {
  useRankingInteraction,
  type RankingInteractionOptions,
} from '@/pages/national/shared/ranking/useRankingInteraction';
import { useRankingViewState } from '@/pages/national/shared/ranking/useRankingViewState';
import {
  NATIONAL_SERIES_ERROR,
  nationalSeriesEmptyState,
} from '@/pages/national/shared/series/nationalSeriesStatus';

export type PartitionRankingFill = {
  data: readonly NationalAdminRow[];
  scale: ContinuousColorScale | null;
  formatValue: NumberFormatter;
  formatBarEnd: NumberFormatter;
  /**
   * Map/hover unit token and Size-row fallback (`people`, `USD`, `USD/year`).
   * Short token for `mapInlineUnit` / tooltips — never a tip that restates
   * the measure title. Currency chrome uses `USD` words; `$` prefixes values.
   */
  sizeLegendLabel: string;
  /**
   * Longer Size & color tip when the short unit is not enough
   * (e.g. Wealth Distribution `people in poorest wealth quintile`,
   * Accessibility `Travel time (min)`, RWI `RWI`). Defaults to
   * `sizeLegendLabel`. When Mix is on, the same string is the Mix End
   * legend noun — only set when End should name a selection-aware measure
   * (Wealth Distribution). Ordinary Mix charts omit this so Size stays on
   * the short unit and Mix shows segment swatches only. Does not change
   * map hover, callout, or color-legend paren.
   */
  sizeTipLabel?: string;
  isFetching: boolean;
  isError: boolean;
  /** Magnitude percent domain. Mix ignores this and always stacks to 100%. */
  isPercentage?: boolean;
};

export type PartitionRankingMagnitudeTooltipProps = ChartTooltipContentProps<BarItem> & {
  rank?: number;
};

export type PartitionRankingMixTooltipProps = ChartTooltipContentProps<StackedBarItem> & {
  rank?: number;
};

type PartitionRankingChartProps = {
  iso3: NationalIso3;
  /**
   * Measure noun only (`Flooded Area`, `Total Population`) — same as map /
   * Size legend. The shell appends `by Region` via `rankingChartTitle`.
   */
  title: string;
  /** Place and dims already joined. Mix / sort captions are appended here. */
  subtitlePrefix: string;
  fill: PartitionRankingFill;
  /**
   * Categorical Mix partition for this ranking. Omit for Magnitude-only
   * (subset map modes and layers with no partition). Mix prefetch is the
   * caller’s job while Mix is allowed.
   */
  mix?: RankingMix;
  /**
   * Meta StatCell readouts before the encoding legend (ChartSection
   * `figures`) — e.g. National Protection Standard on Existing Flood
   * Protection ranking.
   */
  figures?: ReactNode;
  MagnitudeTooltip: ComponentType<PartitionRankingMagnitudeTooltipProps>;
  /**
   * Mix hover. Defaults to mix-share % rows only. Pass a custom tooltip for
   * dual-encoded summaries (e.g. wind km² + %).
   */
  MixTooltip?: ComponentType<PartitionRankingMixTooltipProps>;
  /**
   * Ranking window + place interaction. Defaults from `NationalFigureScope`
   * (Overview Top 10 / local hover; Detail 25 / expand / map pin).
   */
  ranking?: RankingInteractionOptions;
};

/**
 * Magnitude vs Mix ranking for a partition layer.
 * Magnitude is the map metric. Mix is a 100% categorical composition stack
 * of the same ranked places (published zeros stay — Size parity; tip `0`
 * via `rankedMixEndLabel`). Positive stacks are full-width; empty stacks
 * keep the tip. Mix legend shows category swatches; an End label row
 * appears only when `sizeTipLabel` is set (Wealth Distribution’s
 * selection-aware tip). Mix subcategory absolute units live in tooltips.
 * Sort is local. Place pin / expand follow `NationalFigureScope` (or
 * `ranking` overrides). Mix / sort / expand are not URL (Size|Mix does not
 * change the map category). Pass `mix` only for aggregate categorical
 * rankings; omit for Magnitude-only. Category changes stay on card /
 * detail / doughnut. Mix parts may not sum to a published Total/All.
 */
export function PartitionRankingChart({
  iso3,
  title,
  subtitlePrefix,
  fill,
  mix,
  figures,
  MagnitudeTooltip,
  MixTooltip,
  ranking: rankingOptions,
}: PartitionRankingChartProps) {
  const panelTitle = rankingChartTitle(title);
  const geography = useNationalGeography(iso3);
  const { adminLevel } = useNationalAdminLevel();
  const {
    limit,
    expandable,
    expandLimit,
    highlightedId,
    selectedId,
    onHighlightChange,
    onItemSelect,
    clearSelection,
  } = useRankingInteraction(rankingOptions);
  const [direction, setDirection] = useState<RankingDirection>('highest');
  const [expanded, setExpanded] = useState(false);
  const mixAllowed = mix != null;
  const { showMix, rankingView, mixCaption, toggle } = useRankingViewState(mixAllowed);
  const mixSegments = mix?.segments ?? [];
  const mixPartsByAdmId = mix?.partsByAdmId;
  const magnitudeRows = useMemo(() => toRankedBarRows(fill.data), [fill.data]);

  const paintExpanded = expandable && expanded;
  const rankedBars = useMemo(
    () =>
      buildRankedBarItems({
        rows: magnitudeRows,
        scale: fill.scale,
        direction,
        limit,
        expanded: paintExpanded,
        expandLimit,
        pinnedId: selectedId ?? undefined,
      }),
    [direction, expandLimit, fill.scale, limit, magnitudeRows, paintExpanded, selectedId],
  );
  const rankedMix = useMemo(
    () =>
      mixPartsByAdmId
        ? buildRankedStackedBarItems({
            rows: toRankedStackRows(magnitudeRows, mixPartsByAdmId),
            direction,
            limit,
            expanded: paintExpanded,
            expandLimit,
            pinnedId: selectedId ?? undefined,
          })
        : emptyRankedStackedBarItems(),
    [direction, expandLimit, limit, magnitudeRows, mixPartsByAdmId, paintExpanded, selectedId],
  );

  const geographyPending = isNationalQueryPending(geography);
  const mixError = Boolean(showMix && mix?.isError);
  const fillError = fill.isError || geography.isError;
  const error = fillError || mixError;
  const magnitudeHold = useHeldRankingPaint({
    holdKey: rankingMagnitudeHoldKey({
      iso3,
      adminLevel,
      isPercentage: fill.isPercentage,
      sizeLegendLabel: fill.sizeLegendLabel,
    }),
    isFetching: fill.isFetching || geographyPending,
    isError: fillError,
    value: rankedBars,
    isCoherent: (frame) => frame.items.length > 0,
  });
  const mixHold = useHeldRankingPaint({
    holdKey: rankingMixHoldKey({
      iso3,
      adminLevel,
      segmentIds: mixSegments.map((segment) => segment.id),
    }),
    isFetching: mixAllowed && mix?.isFetching === true,
    isError: mixError,
    value: rankedMix,
    isCoherent: (frame) => frame.items.length > 0,
  });
  const magnitudePaint = magnitudeHold.value;
  const mixPaint = mixHold.value;
  const busy = magnitudeHold.busy;
  const hasItems = magnitudePaint.items.length > 0;
  const emptyState = nationalSeriesEmptyState({
    isFetching: busy,
    isError: error,
  });
  const chartInteractive = !busy && !error;
  // Held magnitude window values — Mix end labels stay put while magnitude
  // refetches under strict queries.
  const mapValueByAdmId = useMemo(() => {
    const byId = new Map<string, number | null>();
    for (const item of magnitudePaint.items) {
      byId.set(item.id, item.value);
    }
    return byId;
  }, [magnitudePaint.items]);

  const RankedTooltipContent = useMemo(() => {
    function PartitionRankingTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return <MagnitudeTooltip datum={datum} rank={magnitudePaint.rankById.get(datum.id)} />;
    }

    return PartitionRankingTooltip;
  }, [MagnitudeTooltip, magnitudePaint.rankById]);

  const MixTooltipContent = useMemo(() => {
    function PartitionMixTooltip({ datum }: ChartTooltipContentProps<StackedBarItem>) {
      const rank = mixPaint.rankById.get(datum.id);
      if (MixTooltip != null) {
        return <MixTooltip datum={datum} rank={rank} />;
      }
      return rankedMixTooltip(datum, {
        rank,
        formatSegmentValue: peoplePercentFormatter,
      });
    }

    return PartitionMixTooltip;
  }, [MixTooltip, mixPaint.rankById]);

  const sortCopy = rankingSortCopy({
    truncated: magnitudePaint.truncated,
    direction,
    limit: magnitudePaint.paintLimit,
  });
  // Always mount View so cold pending does not collapse the caption row.
  const view = (
    <ChartViewCaption>
      <RankedBarSortCaption
        sortCopy={sortCopy}
        direction={direction}
        onDirectionChange={setDirection}
        showSort={hasItems}
        leading={
          mixAllowed ? (
            <RankedMixCaption
              label={mixCaption.label}
              ariaLabel={mixCaption.ariaLabel}
              pressed={rankingView === 'mix'}
              onClick={toggle}
            />
          ) : null
        }
      />
    </ChartViewCaption>
  );

  const selectedBarItem = selectedId
    ? magnitudePaint.items.find((item) => item.id === selectedId)
    : undefined;
  const selectedMixItem = selectedId
    ? mixPaint.items.find((item) => item.id === selectedId)
    : undefined;
  const selectedLegendItem = showMix ? selectedMixItem : selectedBarItem;
  const selectedRank = selectedLegendItem
    ? (showMix ? mixPaint : magnitudePaint).rankById.get(selectedLegendItem.id)
    : undefined;
  const regionCount = geographyPending ? null : geography.outlineRows.length;
  const mixItemsPending = mixAllowed && mixHold.busy;

  const magnitudePlot = (
    <BarChart
      orientation="horizontal"
      items={rankingChartItems({
        busy,
        error,
        items: magnitudePaint.items,
        regionCount,
      })}
      formatValue={fill.formatBarEnd}
      {...rankedBarPercentAxis(fill.isPercentage === true)}
      ariaLabel={panelTitle}
      highlightedId={highlightedId}
      selectedId={selectedId}
      onHighlightChange={chartInteractive ? onHighlightChange : undefined}
      onItemSelect={chartInteractive ? onItemSelect : undefined}
      TooltipContent={busy ? undefined : RankedTooltipContent}
      emptyState={emptyState}
    />
  );
  const mixPlot = (
    <StackedBarChart
      orientation="horizontal"
      items={rankingStackedChartItems({
        busy: mixItemsPending,
        error: mixError,
        items: mixPaint.items,
        regionCount,
        segments: mixSegments,
      })}
      formatEndLabel={(item) => rankedMixEndLabel(mapValueByAdmId.get(item.id), fill.formatBarEnd)}
      {...rankedBarPercentAxis(true)}
      ariaLabel={panelTitle}
      highlightedId={highlightedId}
      selectedId={selectedId}
      onHighlightChange={chartInteractive ? onHighlightChange : undefined}
      onItemSelect={chartInteractive ? onItemSelect : undefined}
      TooltipContent={mixItemsPending || mixError ? undefined : MixTooltipContent}
      emptyState={emptyState}
    />
  );

  return (
    <ForegroundPanel aria-label={panelTitle}>
      <ChartSection
        title={panelTitle}
        subtitle={subtitlePrefix}
        view={view}
        busy={busy}
        error={error}
        errorDetail={NATIONAL_SERIES_ERROR}
        figures={figures}
        legend={
          showMix ? (
            <>
              {rankedMixLegend(mixSegments, mixPaint.items[0]?.segments)}
              {fill.sizeTipLabel ? <ChartLegendEndLabelItem sizeLabel={fill.sizeTipLabel} /> : null}
            </>
          ) : (
            <ChartLegendSizeItem
              sizeLabel={fill.sizeTipLabel ?? fill.sizeLegendLabel}
              color={magnitudePaint.items[0]?.color}
            />
          )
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
          expandable && magnitudePaint.overLimit ? (
            <RankedBarExpandControl
              expanded={expanded}
              expandKind={magnitudePaint.expandKind}
              onExpandedChange={setExpanded}
            />
          ) : null
        }
      >
        {mixAllowed ? (
          <RankingViewPlots showMix={showMix} magnitude={magnitudePlot} mix={mixPlot} />
        ) : (
          magnitudePlot
        )}
      </ChartSection>
    </ForegroundPanel>
  );
}
