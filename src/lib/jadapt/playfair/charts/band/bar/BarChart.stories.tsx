import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import { ChartFigure } from '@/lib/playfair/charts/shared/ChartFigure';
import { defaultPercentFormatter } from '@/lib/playfair/charts/shared/format/chartFormatters';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import {
  ChartStoryHost,
  storyRankedBarItems,
  StoryRankedBarTooltip,
  storySignedBarItems,
  useStoryChartHighlightAndSelect,
} from '@/.storybook/chartStoryFixtures';

import { BarChart } from './BarChart';
import { rankedBarPercentAxis } from './rankedBarPercentScale';

const meta = {
  component: BarChart as ComponentType,
  title: 'charts/band/bar/BarChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Zero baseline, ordered by value — descending magnitude order. */
export const ValueOrder = {
  render: () => (
    <ChartStoryHost>
      <BarChart baseline="zero" items={storyRankedBarItems} />
    </ChartStoryHost>
  ),
} satisfies Story;

/** Center baseline, ordered by value, colored from a scale, full-series domain. */
export const CenterValueOrder = {
  render: () => (
    <ChartStoryHost>
      <BarChart
        baseline="center"
        items={[
          { id: 'high', label: 'High', value: 0.84, color: '#1a9850' },
          { id: 'mid', label: 'Mid', value: 0.12, color: '#ffffbf' },
          { id: 'low', label: 'Low', value: -0.63, color: '#d73027' },
        ]}
        xDomain={[-1, 1]}
        formatValue={(value) => value.toFixed(2)}
      />
    </ChartStoryHost>
  ),
} satisfies Story;

const storyYearMagnitudes: BarItem[] = [
  { id: '2019', label: '2019', value: 42 },
  { id: '2020', label: '2020', value: 36, underlined: true },
  { id: '2022', label: '2022', value: 71, emphasized: true, underlined: true },
  { id: '2024', label: '2024', value: 48 },
];

/** Zero baseline, ordered by year, with gap emphasis and a selected-year underline. */
export const YearOrder = {
  render: () => (
    <ChartStoryHost>
      <BarChart baseline="zero" items={storyYearMagnitudes} />
    </ChartStoryHost>
  ),
} satisfies Story;

/** Same zero-baseline list, turned into columns. */
export const Vertical = {
  render: () => (
    <ChartStoryHost widthClass="w-full max-w-md">
      <BarChart baseline="zero" orientation="vertical" items={storyRankedBarItems} />
    </ChartStoryHost>
  ),
} satisfies Story;

/** Fixed 0–100 axis with quartile guides. */
export const PercentScale = {
  render: () => (
    <ChartStoryHost>
      <BarChart
        baseline="zero"
        items={[
          { id: 'london', label: 'London', value: 82.4 },
          { id: 'paris', label: 'Paris', value: 61.0 },
          { id: 'cairo', label: 'Cairo', value: 44.2 },
          { id: 'istanbul', label: 'Istanbul', value: 18.7 },
          { id: 'oslo', label: 'Oslo', value: 3.1 },
        ]}
        {...rankedBarPercentAxis(true)}
        formatValue={(value) => defaultPercentFormatter(value)}
      />
    </ChartStoryHost>
  ),
} satisfies Story;

/** Highlight stroke, selection, and tooltip on a zero baseline. */
export const Controlled = {
  render: function Controlled() {
    const highlightProps = useStoryChartHighlightAndSelect();

    return (
      <ChartStoryHost>
        <BarChart
          baseline="zero"
          items={storyRankedBarItems}
          TooltipContent={StoryRankedBarTooltip}
          {...highlightProps}
        />
      </ChartStoryHost>
    );
  },
} satisfies Story;

/** Center baseline with signed deltas and the same highlight loop. */
export const ControlledCenter = {
  render: function ControlledCenter() {
    const highlightProps = useStoryChartHighlightAndSelect();

    return (
      <ChartStoryHost>
        <BarChart
          baseline="center"
          items={storySignedBarItems}
          TooltipContent={StoryRankedBarTooltip}
          {...highlightProps}
        />
      </ChartStoryHost>
    );
  },
} satisfies Story;

export const EmptyState = {
  render: () => (
    <ChartStoryHost>
      <BarChart items={[]} emptyState="No data available." />
    </ChartStoryHost>
  ),
} satisfies Story;
