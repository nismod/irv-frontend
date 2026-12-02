import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import { ChartLegendSizeItem } from '@/lib/playfair/charts/legend/ChartLegendSizeItem';

import { ChartStoryHost, storyRankedBarItems } from '@/.storybook/chartStoryFixtures';

import { ChartFigure } from './ChartFigure';

const meta = {
  component: ChartFigure as ComponentType,
  title: 'charts/shared/ChartFigure',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Figure column: encoding legend, plot, footer. Meta StatCell readouts use ChartSection `figures` in the StatBlock header (after Selected). Selection pins mount on ChartSection `selected`.',
      },
    },
  },
  argTypes: {
    children: { control: false },
    legend: { control: false },
    footer: { control: false },
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ChartOnly = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure>
        <BarChart items={storyRankedBarItems} />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;

export const WithLegend = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure legend={<ChartLegendSizeItem sizeLabel="Value" />}>
        <BarChart items={storyRankedBarItems} />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;
