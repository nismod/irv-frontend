import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, type ComponentType, type ReactNode } from 'react';

import { rankedBarPercentAxis } from '@/lib/playfair/charts/band/bar/rankedBarPercentScale';
import { ChartLegend } from '@/lib/playfair/charts/legend/ChartLegend';
import { chartSegmentColor } from '@/lib/playfair/charts/legend/chartLegendColors';
import { ChartLegendSegmentItems } from '@/lib/playfair/charts/legend/ChartLegendSegmentItems';
import {
  defaultBarValueFormatter,
  defaultPercentFormatter,
} from '@/lib/playfair/charts/shared/format/chartFormatters';
import type { StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { stackedBarTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/stackedBarTooltipPreset';

import {
  ChartStoryHost,
  storyAdaptedAvoidedStackedBarItems,
  storyStackedBarItems,
  StoryStackedBarTooltip,
  useStoryChartHighlightAndSelect,
} from '@/.storybook/chartStoryFixtures';
import { StoryStackedBarRichTooltip } from '@/.storybook/chartStoryRichTooltips';

import { buildRankedStackedBarItems } from './buildRankedStackedBarItems';
import { StackedBarChart } from './StackedBarChart';
import { stackedBarSegmentEndLabel } from './stackedBarEndLabel';

const meta = {
  component: StackedBarChart as ComponentType,
  title: 'charts/band/stacked/StackedBarChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

const LEGEND_SEGMENTS = [
  { id: 'residential', label: 'Residential', color: 'var(--play-chart-segment-1)' },
  {
    id: 'non-residential',
    label: 'Non-Residential',
    color: 'var(--play-chart-segment-2)',
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    color: 'var(--play-chart-segment-3)',
  },
];

export const Default = {
  render: () => (
    <ChartStoryHost>
      <StackedBarChart orientation="horizontal" items={storyStackedBarItems} />
    </ChartStoryHost>
  ),
} satisfies Story;

export const Vertical = {
  render: () => (
    <ChartStoryHost widthClass="w-full max-w-md">
      <StackedBarChart orientation="vertical" items={storyStackedBarItems} />
    </ChartStoryHost>
  ),
} satisfies Story;

export const WithLegend = {
  render: () => (
    <ChartStoryHost>
      <div className="space-y-2">
        <ChartLegend>
          <ChartLegendSegmentItems segments={LEGEND_SEGMENTS} />
        </ChartLegend>
        <StackedBarChart items={storyStackedBarItems} />
      </div>
    </ChartStoryHost>
  ),
} satisfies Story;

/** highlight stroke + selection + tooltips. */
export const Controlled = {
  render: function Controlled() {
    const highlightProps = useStoryChartHighlightAndSelect();

    return (
      <ChartStoryHost>
        <StackedBarChart
          orientation="horizontal"
          items={storyStackedBarItems}
          TooltipContent={StoryStackedBarTooltip}
          {...highlightProps}
        />
      </ChartStoryHost>
    );
  },
} satisfies Story;

export const Empty = {
  render: () => (
    <ChartStoryHost>
      <StackedBarChart items={[]} emptyState="No stacked values." />
    </ChartStoryHost>
  ),
} satisfies Story;

const ADAPTED_AVOIDED_LEGEND = [
  {
    id: 'adapted',
    label: 'After adaptation',
    color: 'var(--muted-foreground)',
  },
  {
    id: 'avoided',
    label: 'Avoided loss',
    color: 'var(--play-chart-segment-2)',
  },
];

/** Sector rows × adapted + avoided segments. */
export const AdaptedAvoidedBenefits = {
  render: () => (
    <ChartStoryHost>
      <div className="space-y-2">
        <ChartLegend>
          <ChartLegendSegmentItems segments={ADAPTED_AVOIDED_LEGEND} />
        </ChartLegend>
        <StackedBarChart
          orientation="horizontal"
          items={storyAdaptedAvoidedStackedBarItems}
          formatEndLabel={(item) =>
            stackedBarSegmentEndLabel(item, 'avoided', defaultBarValueFormatter)
          }
          ariaLabel="Adapted and avoided benefits by sector"
        />
      </div>
    </ChartStoryHost>
  ),
} satisfies Story;

/** Category ticks with no bar lengths while segment values are null. */
export const PendingSegments = {
  render: () => (
    <ChartStoryHost>
      <StackedBarChart
        orientation="horizontal"
        items={storyAdaptedAvoidedStackedBarItems.map((item) => ({
          ...item,
          segments: item.segments.map((segment) => ({
            ...segment,
            value: null,
          })),
        }))}
      />
    </ChartStoryHost>
  ),
} satisfies Story;

const MIX_PARTS = [
  { id: 'elderly', label: '65+' },
  { id: 'working', label: '15–64' },
  { id: 'schoolage', label: '5–14' },
  { id: 'infant', label: 'Under 5' },
] as const;

const MIX_ROWS = [
  {
    id: 'north',
    label: 'North',
    rankValue: 84,
    elderly: 18,
    working: 90,
    schoolage: 84,
    infant: 22,
  },
  {
    id: 'east',
    label: 'East',
    rankValue: 71,
    elderly: 24,
    working: 110,
    schoolage: 71,
    infant: 30,
  },
  {
    id: 'west',
    label: 'West',
    rankValue: 58,
    elderly: 12,
    working: 80,
    schoolage: 58,
    infant: 18,
  },
  {
    id: 'central',
    label: 'Central',
    rankValue: 44,
    elderly: 30,
    working: 95,
    schoolage: 44,
    infant: 16,
  },
  {
    id: 'south',
    label: 'South',
    rankValue: 36,
    elderly: 20,
    working: 70,
    schoolage: 36,
    infant: 14,
  },
  {
    id: 'coast',
    label: 'Coast',
    rankValue: 28,
    elderly: 16,
    working: 62,
    schoolage: 28,
    infant: 20,
  },
  {
    id: 'highlands',
    label: 'Highlands',
    rankValue: 19,
    elderly: 22,
    working: 54,
    schoolage: 19,
    infant: 12,
  },
  {
    id: 'islands',
    label: 'Islands',
    rankValue: 11,
    elderly: 8,
    working: 40,
    schoolage: 11,
    infant: 9,
  },
] as const;

function StoryRankedMixTooltip({
  datum,
  rankById,
}: {
  datum: StackedBarItem;
  rankById: Map<string, number>;
}): ReactNode {
  return stackedBarTooltipPreset(datum, {
    formatSegmentValue: (value) => defaultPercentFormatter(value),
    rank: rankById.get(datum.id),
    showTotal: false,
  });
}

/**
 * Categorical Mix ranking — sort follows the map Size metric; every segment
 * uses the shared segment palette (same ladder as doughnut). Axis stays
 * 0–100 (composition); positive stacks are full-width; all-zero rows keep a
 * tip `0`. End labels are the map figure (tip only).
 */
export const RankedMix = {
  render: function RankedMix() {
    const highlightProps = useStoryChartHighlightAndSelect();
    const ranked = useMemo(
      () =>
        buildRankedStackedBarItems({
          rows: MIX_ROWS.map((row) => ({
            id: row.id,
            label: row.label,
            rankValue: row.rankValue,
            parts: MIX_PARTS.map((part) => ({
              id: part.id,
              label: part.label,
              value: row[part.id],
            })),
          })),
          direction: 'highest',
          limit: 5,
          expanded: false,
          pinnedId: highlightProps.selectedId ?? undefined,
        }),
      [highlightProps.selectedId],
    );

    return (
      <ChartStoryHost>
        <div className="space-y-2">
          <ChartLegend>
            <ChartLegendSegmentItems
              segments={MIX_PARTS.map((part, index) => ({
                id: part.id,
                label: part.label,
                color: ranked.items[0]?.segments[index]?.color ?? chartSegmentColor(index),
              }))}
            />
          </ChartLegend>
          <StackedBarChart
            orientation="horizontal"
            items={ranked.items}
            {...rankedBarPercentAxis(true)}
            formatEndLabel={(item) => {
              const row = MIX_ROWS.find((entry) => entry.id === item.id);
              return row == null ? null : { text: defaultBarValueFormatter(row.rankValue) };
            }}
            TooltipContent={({ datum }) => (
              <StoryRankedMixTooltip datum={datum} rankById={ranked.rankById} />
            )}
            ariaLabel="Mix ranking"
            {...highlightProps}
          />
        </div>
      </ChartStoryHost>
    );
  },
} satisfies Story;

/** Total + segment swatch rows with table-precision formatters — story-only rich tooltip. */
export const RichTooltip = {
  render: function RichTooltip() {
    const highlightProps = useStoryChartHighlightAndSelect();

    return (
      <ChartStoryHost>
        <StackedBarChart
          orientation="horizontal"
          items={storyStackedBarItems}
          TooltipContent={StoryStackedBarRichTooltip}
          {...highlightProps}
        />
      </ChartStoryHost>
    );
  },
} satisfies Story;
