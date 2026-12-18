import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import { ChartLegend } from '@/lib/playfair/legend/panel/ChartLegend';
import { CHART_SEGMENT_COLORS } from '@/lib/playfair/legend/panel/chartLegendColors';
import { ChartLegendSeriesItems } from '@/lib/playfair/legend/panel/ChartLegendSeriesItems';

import { LegendStoryIntrinsicHost } from '@/.storybook/legendStoryFixtures';

const series = [
  {
    id: 'baseline',
    label: 'Baseline',
    stroke: CHART_SEGMENT_COLORS[0],
  },
  {
    id: 'comparison',
    label: 'Comparison',
    stroke: CHART_SEGMENT_COLORS[1],
    strokeDasharray: '4 3',
  },
];

const meta = {
  component: ChartLegendSeriesItems as ComponentType,
  title: 'legend/panel/ChartLegendSeriesItems',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Multi-series stroke keys (continuous line panels). */
export const Default = {
  render: () => (
    <LegendStoryIntrinsicHost>
      <ChartLegend>
        <ChartLegendSeriesItems series={series} />
      </ChartLegend>
    </LegendStoryIntrinsicHost>
  ),
} satisfies Story;

/** Emphasize the pinned / selected series row. */
export const Selected = {
  render: () => (
    <LegendStoryIntrinsicHost>
      <ChartLegend>
        <ChartLegendSeriesItems series={series} selectedId="comparison" />
      </ChartLegend>
    </LegendStoryIntrinsicHost>
  ),
} satisfies Story;
