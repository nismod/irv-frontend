import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState, type ComponentType } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { SegmentedControl } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import {
  buildRankedBarItems,
  rankingSortCopy,
  type RankingDirection,
} from '@/lib/playfair/charts/band/bar/buildRankedBarItems';
import { RankedBarExpandControl } from '@/lib/playfair/charts/band/bar/RankedBarExpandControl';
import { RankedBarSortCaption } from '@/lib/playfair/charts/band/bar/RankedBarSortButton';
import { RankedMixCaption } from '@/lib/playfair/charts/band/bar/RankedMixCaption';
import { ChartLegendSizeItem } from '@/lib/playfair/charts/legend/ChartLegendSizeItem';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { formatRankSuffix } from '@/lib/playfair/charts/tooltip/presets/formatRankSuffix';
import { StatBlockGrid } from '@/lib/playfair/figure/StatBlockGrid';
import { StatCell } from '@/lib/playfair/figure/StatCell';
import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';

import { ChartStoryHost, storyRankedBarItems } from '@/.storybook/chartStoryFixtures';

import { ChartSection } from './ChartSection';
import { ChartViewCaption } from './ChartViewCaption';

/**
 * Slotted chart panel.
 *
 * | Slot | Role |
 * | --- | --- |
 * | title | Identity (+ info / busy / error / action) |
 * | subtitle | Muted place + filter context |
 * | view | Chart-local presentation (ChartViewCaption) |
 * | selected | Pin caption (ChartSelectedCaption) |
 * | figures | Meta StatCell readouts (after Selected; before header→body gap) |
 * | legend | Encoding only (Size / Mix / series) |
 * | children | Plot / body |
 * | footer | Show all / more / less |
 */
const meta = {
  component: ChartSection as ComponentType,
  title: 'charts/shared/ChartSection',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Canonical chart panel shell. Subtitle is context; view is presentation; selected is the pin caption under view; figures are meta StatCell readouts after Selected in the copy column (header→body gap before the legend); legend is encoding only. Pass ChartSelectedCaption on `selected`, not inside `legend`.',
      },
    },
  },
  argTypes: {
    children: { control: false },
    legend: { control: false },
    selected: { control: false },
    footer: { control: false },
    figures: { control: false },
    info: { control: false },
    action: { control: false },
    subtitle: { control: false },
    view: { control: false },
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

const encodingLegend = <ChartLegendSizeItem sizeLabel="Value" />;

export const Default = {
  render: () => (
    <ChartStoryHost>
      <ChartSection title="Rankings">
        <BarChart orientation="horizontal" items={storyRankedBarItems} />
      </ChartSection>
    </ChartStoryHost>
  ),
} satisfies Story;

export const WithLegend = {
  render: () => (
    <ChartStoryHost>
      <ChartSection title="Rankings" legend={encodingLegend}>
        <BarChart orientation="horizontal" items={storyRankedBarItems} />
      </ChartSection>
    </ChartStoryHost>
  ),
} satisfies Story;

export const WithFigures = {
  render: () => (
    <ChartStoryHost>
      <ChartSection
        title="Rankings"
        legend={encodingLegend}
        figures={
          <StatBlockGrid minCellWidth="6.5rem">
            <StatCell label="Baseline" value="−0.142" />
            <StatCell label="Adapted" value="−0.118" />
            <StatCell label="Change" value="0.024" />
          </StatBlockGrid>
        }
      >
        <BarChart orientation="horizontal" items={storyRankedBarItems} />
      </ChartSection>
    </ChartStoryHost>
  ),
} satisfies Story;

export const WithInfo = {
  render: () => (
    <ChartStoryHost>
      <ChartSection
        title="Rankings"
        info="Bar length is the mapped value. Hover a bar to highlight that row."
        legend={encodingLegend}
      >
        <BarChart orientation="horizontal" items={storyRankedBarItems} />
      </ChartSection>
    </ChartStoryHost>
  ),
} satisfies Story;

export const WithSubtitle = {
  render: () => (
    <ChartStoryHost>
      <ChartSection title="Rankings" subtitle="All units in the selection." legend={encodingLegend}>
        <BarChart orientation="horizontal" items={storyRankedBarItems} />
      </ChartSection>
    </ChartStoryHost>
  ),
} satisfies Story;

/** View: sort and Mix under muted place context. Mix is chrome only — plot stays Size. */
export const WithViewControls = {
  render: function WithViewControls() {
    const [direction, setDirection] = useState<RankingDirection>('highest');
    const [rankingView, setRankingView] = useState<'magnitude' | 'mix'>('magnitude');
    const scale = useMemo(() => {
      const values = storyRankedBarItems
        .map((item) => item.value)
        .filter((value): value is number => value != null);
      return buildSequentialColorScale(values);
    }, []);
    const ranked = buildRankedBarItems({
      rows: storyRankedBarItems.map((item) => ({
        id: item.id,
        label: item.label,
        value: item.value,
      })),
      scale,
      direction,
      limit: storyRankedBarItems.length,
    });
    const sortCopy = rankingSortCopy({
      truncated: ranked.truncated,
      direction,
      limit: ranked.paintLimit,
    });

    return (
      <ChartStoryHost>
        <ChartSection
          title="Rankings"
          subtitle="All units in the selection."
          view={
            <ChartViewCaption>
              <RankedBarSortCaption
                sortCopy={sortCopy}
                direction={direction}
                onDirectionChange={setDirection}
                leading={
                  <RankedMixCaption
                    label={rankingView === 'mix' ? 'Mix' : 'Size'}
                    ariaLabel={rankingView === 'mix' ? 'Show size' : 'Show mix'}
                    pressed={rankingView === 'mix'}
                    onClick={() =>
                      setRankingView((current) => (current === 'mix' ? 'magnitude' : 'mix'))
                    }
                  />
                }
              />
            </ChartViewCaption>
          }
          legend={<ChartLegendSizeItem sizeLabel="Value" color={ranked.items[0]?.color} />}
          selected={
            <ChartSelectedCaption
              valueLabel={ranked.items[0]?.label}
              valueSuffix={formatRankSuffix(1)}
            />
          }
        >
          <BarChart
            orientation="horizontal"
            items={ranked.items}
            selectedId={ranked.items[0]?.id}
          />
        </ChartSection>
      </ChartStoryHost>
    );
  },
} satisfies Story;

/**
 * Full panel stack: context subtitle, View, Selected caption, figures
 * (copy column), then encoding legend, plot, and footer.
 */
export const PanelAnatomy = {
  render: function PanelAnatomy() {
    const [direction, setDirection] = useState<RankingDirection>('highest');
    const [expanded, setExpanded] = useState(false);
    const [pinnedId, setPinnedId] = useState<string | null>(storyRankedBarItems[0]?.id ?? null);
    const scale = useMemo(() => {
      const values = storyRankedBarItems
        .map((item) => item.value)
        .filter((value): value is number => value != null);
      return buildSequentialColorScale(values);
    }, []);
    const ranked = buildRankedBarItems({
      rows: storyRankedBarItems.map((item) => ({
        id: item.id,
        label: item.label,
        value: item.value,
      })),
      scale,
      direction,
      limit: 3,
      expanded,
      pinnedId: pinnedId ?? undefined,
    });
    const sortCopy = rankingSortCopy({
      truncated: ranked.truncated,
      direction,
      limit: ranked.paintLimit,
    });
    const selectedItem = pinnedId ? ranked.items.find((item) => item.id === pinnedId) : undefined;
    const selectedRank = selectedItem ? ranked.rankById.get(selectedItem.id) : undefined;

    return (
      <ChartStoryHost>
        <ForegroundPanel aria-label="Rankings">
          <ChartSection
            title="Rankings"
            subtitle="Demo region · Admin 1"
            view={
              <ChartViewCaption>
                <RankedBarSortCaption
                  sortCopy={sortCopy}
                  direction={direction}
                  onDirectionChange={setDirection}
                />
              </ChartViewCaption>
            }
            selected={
              <ChartSelectedCaption
                valueLabel={selectedItem?.label}
                valueSuffix={formatRankSuffix(selectedRank)}
                onDismiss={pinnedId != null ? () => setPinnedId(null) : undefined}
              />
            }
            figures={
              <StatBlockGrid minCellWidth="6.5rem">
                <StatCell label="Units" value="12" />
                <StatCell label="Median" value="48" />
              </StatBlockGrid>
            }
            legend={<ChartLegendSizeItem sizeLabel="Value" color={ranked.items[0]?.color} />}
            footer={
              ranked.overLimit ? (
                <RankedBarExpandControl
                  expanded={expanded}
                  expandKind={ranked.expandKind}
                  onExpandedChange={setExpanded}
                />
              ) : null
            }
          >
            <BarChart
              orientation="horizontal"
              items={ranked.items}
              selectedId={pinnedId}
              onItemSelect={setPinnedId}
            />
          </ChartSection>
        </ForegroundPanel>
      </ChartStoryHost>
    );
  },
} satisfies Story;

const SOFT_CAP_EXPAND_LIMIT = 100;
const SOFT_CAP_COLLAPSE_LIMIT = 25;

/** Soft expand cap: n > 100 → Show more / Top 100 when expanded. */
export const SoftCapExpand = {
  render: function SoftCapExpand() {
    const [direction, setDirection] = useState<RankingDirection>('highest');
    const [expanded, setExpanded] = useState(false);
    const rows = useMemo(
      () =>
        Array.from({ length: 120 }, (_, index) => ({
          id: `unit-${index + 1}`,
          label: `Unit ${index + 1}`,
          value: 120 - index,
        })),
      [],
    );
    const scale = useMemo(() => buildSequentialColorScale(rows.map((row) => row.value)), [rows]);
    const ranked = buildRankedBarItems({
      rows,
      scale,
      direction,
      limit: SOFT_CAP_COLLAPSE_LIMIT,
      expanded,
      expandLimit: SOFT_CAP_EXPAND_LIMIT,
    });
    const sortCopy = rankingSortCopy({
      truncated: ranked.truncated,
      direction,
      limit: ranked.paintLimit,
    });

    return (
      <ChartStoryHost>
        <ChartSection
          title="Rankings"
          subtitle="120 units · expand soft-capped at 100"
          view={
            <ChartViewCaption>
              <RankedBarSortCaption
                sortCopy={sortCopy}
                direction={direction}
                onDirectionChange={setDirection}
              />
            </ChartViewCaption>
          }
          legend={<ChartLegendSizeItem sizeLabel="Value" />}
          footer={
            ranked.overLimit ? (
              <RankedBarExpandControl
                expanded={expanded}
                expandKind={ranked.expandKind}
                onExpandedChange={setExpanded}
              />
            ) : null
          }
        >
          <BarChart orientation="horizontal" items={ranked.items} />
        </ChartSection>
      </ChartStoryHost>
    );
  },
} satisfies Story;

/** Control beside the title+subtitle column — title→subtitle gap stays fixed. */
export const WithAction = {
  render: function WithAction() {
    const [view, setView] = useState<'totals' | 'share'>('totals');

    return (
      <ChartStoryHost>
        <ChartSection
          title="Rankings"
          subtitle="All units in the selection."
          action={
            <SegmentedControl<'totals' | 'share'>
              ariaLabel="Summary view"
              size="sm"
              value={view}
              onValueChange={setView}
              options={[
                { id: 'totals', label: 'Totals' },
                { id: 'share', label: 'Share' },
              ]}
            />
          }
          legend={encodingLegend}
        >
          <BarChart orientation="horizontal" items={storyRankedBarItems} />
        </ChartSection>
      </ChartStoryHost>
    );
  },
} satisfies Story;

/** Chart section inside a ForegroundPanel well. */
export const InForegroundPanel = {
  render: () => (
    <ChartStoryHost>
      <ForegroundPanel aria-label="Rankings">
        <ChartSection
          title="Rankings"
          subtitle="All units in the selection."
          info="Bar length is the mapped value."
          legend={encodingLegend}
        >
          <BarChart orientation="horizontal" items={storyRankedBarItems} />
        </ChartSection>
      </ForegroundPanel>
    </ChartStoryHost>
  ),
} satisfies Story;

export const Busy = {
  render: () => (
    <ChartStoryHost>
      <ChartSection title="Rankings" busy legend={encodingLegend}>
        <BarChart orientation="horizontal" items={[]} />
      </ChartSection>
    </ChartStoryHost>
  ),
} satisfies Story;

export const Error = {
  render: () => (
    <ChartStoryHost>
      <ChartSection
        title="Rankings"
        error
        errorDetail="Could not load this layer."
        legend={encodingLegend}
      >
        <BarChart orientation="horizontal" items={[]} />
      </ChartSection>
    </ChartStoryHost>
  ),
} satisfies Story;

const LONG_TITLE = 'Highest and lowest administrative units for the selected population encoding';

export const BusyLongTitle = {
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <ChartStoryHost>
      <ChartSection title={LONG_TITLE} busy legend={encodingLegend}>
        <BarChart orientation="horizontal" items={[]} />
      </ChartSection>
    </ChartStoryHost>
  ),
} satisfies Story;

export const ErrorLongTitle = {
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <ChartStoryHost>
      <ChartSection
        title={LONG_TITLE}
        error
        errorDetail="Could not load this layer."
        legend={encodingLegend}
      >
        <BarChart orientation="horizontal" items={[]} />
      </ChartSection>
    </ChartStoryHost>
  ),
} satisfies Story;
