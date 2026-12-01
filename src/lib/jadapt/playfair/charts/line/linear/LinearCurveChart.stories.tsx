import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import { ChartFigure } from '@/lib/playfair/charts/shared/ChartFigure';
import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import { ChartStoryHost } from '@/.storybook/chartStoryFixtures';

import { LinearCurveChart } from './LinearCurveChart';

const meta = {
  component: LinearCurveChart as ComponentType,
  title: 'charts/line/linear/LinearCurveChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

const THRESHOLD_TICKS = [15, 30, 60, 120];

const peopleWithin: ContinuousSeries[] = [
  {
    id: 'within',
    label: 'People',
    points: [
      { x: 15, y: 498_641 },
      { x: 30, y: 655_521 },
      { x: 60, y: 759_922 },
      { x: 120, y: 812_400 },
    ],
  },
];

export const Default = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure>
        <LinearCurveChart
          series={peopleWithin}
          xTickValues={THRESHOLD_TICKS}
          xAxisLabel="min"
          yAxisLabel="people"
          formatTooltipX={(value) => `${value} minutes`}
        />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;

export const Empty = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure>
        <LinearCurveChart
          series={[]}
          xTickValues={THRESHOLD_TICKS}
          xAxisLabel="min"
          yAxisLabel="people"
          emptyState="No population counts for this place."
        />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;
