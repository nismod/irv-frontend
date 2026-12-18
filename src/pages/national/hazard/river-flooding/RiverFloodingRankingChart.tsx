import { useMemo, useState } from 'react';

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
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { ChartViewCaption } from '@/lib/playfair/charts/shared/ChartViewCaption';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { formatRankSuffix } from '@/lib/playfair/charts/tooltip/presets/formatRankSuffix';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import { useNationalGeography } from '@/pages/national/boundaries/useNationalGeography';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiverFloodingLayerControls } from '@/pages/national/hazard/river-flooding/riverFloodingAtoms';
import { useRiverFloodingFill } from '@/pages/national/hazard/river-flooding/useRiverFloodingFill';
import { isNationalQueryPending } from '@/pages/national/loading/nationalQueryPending';
import { returnPeriodLabel } from '@/pages/national/shared/controls/returnPeriod';
import {
  chartSubtitle,
  placeScopeSubtitle,
  rankingChartTitle,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { rankedFillTooltip } from '@/pages/national/shared/ranking/rankedFillTooltip';
import { rankingChartItems } from '@/pages/national/shared/ranking/rankingChartItems';
import { rankingMagnitudeHoldKey } from '@/pages/national/shared/ranking/rankingHoldKey';
import { toRankedBarRows } from '@/pages/national/shared/ranking/toRankedBarRows';
import { useHeldRankingPaint } from '@/pages/national/shared/ranking/useHeldRankingPaint';
import { useRankingInteraction } from '@/pages/national/shared/ranking/useRankingInteraction';
import {
  NATIONAL_SERIES_ERROR,
  nationalSeriesEmptyState,
} from '@/pages/national/shared/series/nationalSeriesStatus';

type RiverFloodingRankingChartProps = {
  iso3: NationalIso3;
};

/**
 * River flooding rankings for Overview and Detail.
 * Bars match the map fill for the active return period × metric.
 * Subtitle is place · RP (measure stays in the title). Percent Flooded locks
 * the value axis at 0–100. Extent metrics use Size dual tooltips (viz +
 * rank; callout/map keep the muted counterpart). Depth stays plain.
 * Ranking window + pin come from `NationalFigureScope` via
 * `useRankingInteraction` (Overview Top 10, local hover; Detail 25 / expand,
 * map pin).
 */
export function RiverFloodingRankingChart({ iso3 }: RiverFloodingRankingChartProps) {
  const { returnPeriod } = useRiverFloodingLayerControls();
  const riverFlooding = useRiverFloodingFill(iso3);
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
  } = useRankingInteraction();
  const [direction, setDirection] = useState<RankingDirection>('highest');
  const [expanded, setExpanded] = useState(false);
  const paintExpanded = expandable && expanded;

  const ranked = useMemo(
    () =>
      buildRankedBarItems({
        rows: toRankedBarRows(riverFlooding.data),
        scale: riverFlooding.scale,
        direction,
        limit,
        expanded: paintExpanded,
        expandLimit,
        pinnedId: selectedId ?? undefined,
      }),
    [
      direction,
      expandLimit,
      limit,
      paintExpanded,
      riverFlooding.data,
      riverFlooding.scale,
      selectedId,
    ],
  );

  const formatBarEnd = riverFlooding.formatBarEnd;
  const geographyPending = isNationalQueryPending(geography);
  const error = riverFlooding.isError || geography.isError;
  const hold = useHeldRankingPaint({
    holdKey: rankingMagnitudeHoldKey({
      iso3,
      adminLevel,
      isPercentage: riverFlooding.isPercentage,
      sizeLegendLabel: riverFlooding.sizeLegendLabel,
      encoding: riverFlooding.sliceLabel,
    }),
    isFetching: riverFlooding.isFetching || geographyPending,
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
    function RiverFloodingRankingTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return rankedFillTooltip(datum, riverFlooding, paint.rankById.get(datum.id));
    }

    return RiverFloodingRankingTooltip;
  }, [riverFlooding, paint.rankById]);

  const title = rankingChartTitle(riverFlooding.sliceLabel);
  const sortCopy = rankingSortCopy({
    truncated: paint.truncated,
    direction,
    limit: paint.paintLimit,
  });
  const geographyLabel = chartSubtitle(
    placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
    returnPeriodLabel(returnPeriod),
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
        legend={
          <ChartLegendSizeItem
            sizeLabel={riverFlooding.sizeLegendLabel}
            color={paint.items[0]?.color}
          />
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
          {...rankedBarPercentAxis(riverFlooding.isPercentage)}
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
