import { useMemo, useState } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import {
  buildRankedBarItems,
  rankingSortCopy,
  type RankedBarItems,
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
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';
import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { OutcomesFill } from '@/pages/national/adaptation-outcomes/shared/useOutcomesFill';
import { useNationalGeography } from '@/pages/national/boundaries/useNationalGeography';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { isNationalQueryPending } from '@/pages/national/loading/nationalQueryPending';
import {
  chartSubtitle,
  placeScopeSubtitle,
  rankingChartTitle,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { rankedBarTooltip } from '@/pages/national/shared/ranking/rankedBarTooltip';
import { rankingChartItems } from '@/pages/national/shared/ranking/rankingChartItems';
import { rankingMagnitudeHoldKey } from '@/pages/national/shared/ranking/rankingHoldKey';
import { toRankedBarRows } from '@/pages/national/shared/ranking/toRankedBarRows';
import { useHeldRankingPaint } from '@/pages/national/shared/ranking/useHeldRankingPaint';
import {
  useRankingInteraction,
  type RankingInteractionOptions,
} from '@/pages/national/shared/ranking/useRankingInteraction';
import {
  NATIONAL_SERIES_ERROR,
  nationalSeriesEmptyState,
} from '@/pages/national/shared/series/nationalSeriesStatus';

type OutcomesRankingChartProps = {
  iso3: NationalIso3;
  fill: OutcomesFill;
  /**
   * Ranking window + place interaction. Defaults from `NationalFigureScope`
   * (Overview Top 10 / local hover; Detail 25 / expand / map pin).
   */
  ranking?: RankingInteractionOptions;
};

/**
 * Ranked bars plus the scale that owns baseline / xDomain.
 * BCR sector/wealth refetches can null the live scale while cost stays
 * cached — holding scale with the bars keeps the break-even center baseline.
 */
type OutcomesRankingHold = {
  ranked: RankedBarItems;
  scale: ContinuousColorScale | null;
};

/**
 * Ranking for the active Outcomes Metric choropleth.
 * BCR encodes BCR − 1 on a diverging scale (center = break-even). Held scale
 * must travel with held bars so sector switches do not flash to a zero baseline.
 * Place pin / expand follow `NationalFigureScope` (or `ranking` overrides).
 */
export function OutcomesRankingChart({
  iso3,
  fill,
  ranking: rankingOptions,
}: OutcomesRankingChartProps) {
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
  const paintExpanded = expandable && expanded;

  const ranked = useMemo(
    () =>
      buildRankedBarItems({
        rows: toRankedBarRows(fill.data),
        scale: fill.scale,
        direction,
        limit,
        expanded: paintExpanded,
        expandLimit,
        pinnedId: selectedId ?? undefined,
      }),
    [direction, expandLimit, fill.data, fill.scale, limit, paintExpanded, selectedId],
  );

  const geographyPending = isNationalQueryPending(geography);
  const error = fill.isError || geography.isError;
  // Stable identity for useHeldWhilePending — a fresh `{ ranked, scale }` each
  // render never settles the immutable bag (infinite setState).
  const holdValue = useMemo(
    () => ({ ranked, scale: fill.scale }) satisfies OutcomesRankingHold,
    [ranked, fill.scale],
  );
  const hold = useHeldRankingPaint({
    holdKey: rankingMagnitudeHoldKey({
      iso3,
      adminLevel,
      sizeLegendLabel: fill.sizeLegendLabel,
      encoding: fill.sliceLabel,
    }),
    isFetching: fill.isFetching || geographyPending,
    isError: error,
    value: holdValue,
    isCoherent: (v) => v.scale != null && v.ranked.items.length > 0,
  });
  const busy = hold.busy;
  const paint = hold.value.ranked;
  const scale = hold.value.scale;
  const hasItems = paint.items.length > 0;
  const emptyState = nationalSeriesEmptyState({
    isFetching: busy,
    isError: error,
  });
  const chartInteractive = !busy && !error;
  const diverging = scale?.kind === 'diverging';

  const RankedTooltipContent = useMemo(() => {
    function OutcomesRankingTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return rankedBarTooltip(datum, {
        formatValue: fill.formatValue,
        sizeLegendLabel: fill.sizeLegendLabel,
        rank: paint.rankById.get(datum.id),
      });
    }
    return OutcomesRankingTooltip;
  }, [fill.formatValue, fill.sizeLegendLabel, paint.rankById]);

  const panelTitle = rankingChartTitle(fill.sliceLabel);
  // BCR map unit is empty — Size row falls back to the measure noun.
  const rankingSizeLabel = fill.sizeLegendLabel || fill.sliceLabel;
  const sortCopy = rankingSortCopy({
    truncated: paint.truncated,
    direction,
    limit: paint.paintLimit,
  });
  const geographyLabel = chartSubtitle(
    placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
    ...(fill.rankingFilterLabel != null ? [fill.rankingFilterLabel] : []),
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
    <ForegroundPanel aria-label={panelTitle}>
      <ChartSection
        title={panelTitle}
        subtitle={geographyLabel}
        view={view}
        busy={busy}
        error={error}
        errorDetail={NATIONAL_SERIES_ERROR}
        legend={<ChartLegendSizeItem sizeLabel={rankingSizeLabel} color={paint.items[0]?.color} />}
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
          formatValue={fill.formatBarEnd}
          formatReferenceValue={fill.formatBarEnd}
          baseline={diverging ? 'center' : 'zero'}
          xDomain={diverging ? scale?.domain : undefined}
          ariaLabel={panelTitle}
          highlightedId={highlightedId}
          selectedId={selectedId}
          onHighlightChange={chartInteractive ? onHighlightChange : undefined}
          onItemSelect={chartInteractive ? onItemSelect : undefined}
          TooltipContent={busy ? undefined : RankedTooltipContent}
          emptyState={emptyState}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
