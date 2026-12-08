import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { DoughnutChartLegend } from '@/lib/playfair/charts/doughnut/DoughnutChartLegend';
import { defaultBarValueFormatter } from '@/lib/playfair/charts/shared/format/chartFormatters';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { DoughnutSegment } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { doughnutTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/doughnutTooltipPreset';
import { ChartLegend } from '@/lib/playfair/legend/panel/ChartLegend';

import { ChartStoryHost, useStoryChartHighlightAndSelect } from '@/.storybook/chartStoryFixtures';

import { DoughnutChart } from './DoughnutChart';
import type { DoughnutPaintSegment } from './prepareDoughnutArcs';

const meta = {
  component: DoughnutChart,
  title: 'charts/doughnut/DoughnutChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    padAngle: 0,
    minAngle: 0.05,
  },
  argTypes: {
    padAngle: {
      control: { type: 'number', min: 0, max: 0.1, step: 0.005 },
      description: 'Radians of gap between wedges (d3 pad).',
    },
    minAngle: {
      control: { type: 'number', min: 0, max: 0.2, step: 0.01 },
      description: 'Minimum painted wedge span in radians after pad.',
    },
  },
} satisfies Meta<typeof DoughnutChart>;

export default meta;
/** Args on meta are defaults for Controls — stories need not restate them. */
type Story = StoryObj<typeof DoughnutChart>;

const STORY_SEGMENTS: DoughnutSegment[] = [
  { id: 'elderly', label: '65+', value: 12_400 },
  { id: 'working', label: '15–64', value: 84_200 },
  { id: 'schoolage', label: '5–14', value: 31_100 },
  { id: 'infant', label: 'Under 5', value: 18_600 },
];

/** Flood-like rural / town / city split — tiny town + city shares. */
const SLIVER_SEGMENTS: DoughnutSegment[] = [
  { id: 'rural', label: 'Rural', value: 980 },
  { id: 'town', label: 'Town', value: 15 },
  { id: 'city', label: 'City', value: 5 },
];

const STORY_TOTAL = STORY_SEGMENTS.reduce((sum, segment) => sum + (segment.value ?? 0), 0);

const SLIVER_TOTAL = SLIVER_SEGMENTS.reduce((sum, segment) => sum + (segment.value ?? 0), 0);

function StoryCenter({ value }: { value: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <TypeText as="span" step="meta" emphasis="muted">
        Total
      </TypeText>
      <TypeText as="span" step="data" weight="semibold" tabular>
        {value}
      </TypeText>
    </div>
  );
}

function StoryDoughnutTooltip({ datum }: ChartTooltipContentProps<DoughnutPaintSegment>) {
  return doughnutTooltipPreset(datum, {
    formatValue: (value) => defaultBarValueFormatter(value),
  });
}

/** Four segments, center total, and a color legend. */
export const Default = {
  render: (args) => (
    <ChartStoryHost widthClass="w-full max-w-sm">
      <div className="space-y-3">
        <ChartLegend>
          <DoughnutChartLegend segments={STORY_SEGMENTS} />
        </ChartLegend>
        <DoughnutChart
          {...args}
          segments={STORY_SEGMENTS}
          center={<StoryCenter value={defaultBarValueFormatter(STORY_TOTAL)} />}
        />
      </div>
    </ChartStoryHost>
  ),
} satisfies Story;

/**
 * Highlight stroke, selection, tooltip, and legend clicks.
 * Legend hover/focus shares `onHighlightChange` with the plot so the matching
 * wedge strokes; idle rows keep provisional label hover (foreground only).
 */
export const Controlled = {
  render: function Controlled(args) {
    const [selectedId, setSelectedId] = useState<string | null>('working');
    const highlightProps = useStoryChartHighlightAndSelect();

    return (
      <ChartStoryHost widthClass="w-full max-w-sm">
        <div className="space-y-3">
          <ChartLegend>
            <DoughnutChartLegend
              segments={STORY_SEGMENTS}
              selectedId={selectedId}
              onItemSelect={setSelectedId}
              onHighlightChange={highlightProps.onHighlightChange}
            />
          </ChartLegend>
          <DoughnutChart
            {...args}
            segments={STORY_SEGMENTS}
            center={<StoryCenter value={defaultBarValueFormatter(STORY_TOTAL)} />}
            TooltipContent={StoryDoughnutTooltip}
            {...highlightProps}
            selectedId={selectedId}
            onItemSelect={setSelectedId}
          />
        </div>
      </ChartStoryHost>
    );
  },
} satisfies Story;

/**
 * Dominant rural share with town/city slivers — use Controls to nudge
 * `padAngle` / `minAngle` and check tiny wedges stay readable.
 */
export const Slivers = {
  render: (args) => (
    <ChartStoryHost widthClass="w-full max-w-sm">
      <div className="space-y-3">
        <ChartLegend>
          <DoughnutChartLegend segments={SLIVER_SEGMENTS} />
        </ChartLegend>
        <DoughnutChart
          {...args}
          segments={SLIVER_SEGMENTS}
          center={<StoryCenter value={defaultBarValueFormatter(SLIVER_TOTAL)} />}
        />
      </div>
    </ChartStoryHost>
  ),
} satisfies Story;

/** Zero and null wedges stay in the legend; zero remains legend-selectable. */
export const ZeroAndMissing = {
  render: function ZeroAndMissing(args) {
    const highlightProps = useStoryChartHighlightAndSelect();
    const segments: DoughnutSegment[] = [
      { id: 'elderly', label: '65+', value: 12_400 },
      { id: 'working', label: '15–64', value: 0 },
      { id: 'schoolage', label: '5–14', value: null },
      { id: 'infant', label: 'Under 5', value: 18_600 },
    ];

    return (
      <ChartStoryHost widthClass="w-full max-w-sm">
        <div className="space-y-3">
          <ChartLegend>
            <DoughnutChartLegend
              segments={segments}
              selectedId={highlightProps.selectedId}
              onItemSelect={highlightProps.onItemSelect}
              onHighlightChange={highlightProps.onHighlightChange}
            />
          </ChartLegend>
          <DoughnutChart
            {...args}
            segments={segments}
            center={<StoryCenter value="31.0K" />}
            TooltipContent={StoryDoughnutTooltip}
            {...highlightProps}
          />
        </div>
      </ChartStoryHost>
    );
  },
} satisfies Story;

export const EmptyState = {
  render: () => (
    <ChartStoryHost>
      <DoughnutChart segments={[]} emptyState="No age bands for this place." />
    </ChartStoryHost>
  ),
} satisfies Story;

/** All-null segments — hole and legend only, no painted arcs. */
export const PendingNull = {
  render: (args) => {
    const segments: DoughnutSegment[] = [
      { id: 'elderly', label: '65+', value: null },
      { id: 'working', label: '15–64', value: null },
      { id: 'schoolage', label: '5–14', value: null },
      { id: 'infant', label: 'Under 5', value: null },
    ];

    return (
      <ChartStoryHost widthClass="w-full max-w-sm">
        <div className="space-y-3">
          <ChartLegend>
            <DoughnutChartLegend segments={segments} />
          </ChartLegend>
          <DoughnutChart {...args} segments={segments} center={<StoryCenter value="—" />} />
        </div>
      </ChartStoryHost>
    );
  },
} satisfies Story;
