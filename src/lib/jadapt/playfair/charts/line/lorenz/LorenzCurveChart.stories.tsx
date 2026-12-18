import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import { ContinuousLineChartLegend } from '@/lib/playfair/charts/line/shared/ContinuousLineChartLegend';
import { ChartFigure } from '@/lib/playfair/charts/shared/ChartFigure';
import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { CHART_SEGMENT_COLORS } from '@/lib/playfair/legend/panel/chartLegendColors';

import {
  ChartStoryHost,
  storyLorenzAxisLabels,
  storyLorenzBaseline,
  storyLorenzComparison,
} from '@/.storybook/chartStoryFixtures';
import { createStoryContinuousLineHoverWithComparisons } from '@/.storybook/chartStoryRichTooltips';

import { LorenzCurveChart } from './LorenzCurveChart';

const meta = {
  component: LorenzCurveChart as ComponentType,
  title: 'charts/line/lorenz/LorenzCurveChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

const baselineSeries: ContinuousSeries[] = [
  {
    id: 'baseline',
    label: 'Baseline',
    points: [...storyLorenzBaseline],
    stroke: CHART_SEGMENT_COLORS[0],
  },
];

const multiSeries: ContinuousSeries[] = [
  {
    id: 'baseline',
    label: 'Baseline',
    points: [...storyLorenzBaseline],
    stroke: CHART_SEGMENT_COLORS[0],
  },
  {
    id: 'comparison',
    label: 'Comparison',
    points: [...storyLorenzComparison],
    stroke: 'oklch(0.72 0.14 200)',
  },
];

export const Default = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure legend={<ContinuousLineChartLegend series={baselineSeries} showEqualityLine />}>
        <LorenzCurveChart {...storyLorenzAxisLabels} series={baselineSeries} />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;

export const MultiSeries = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure legend={<ContinuousLineChartLegend series={multiSeries} showEqualityLine />}>
        <LorenzCurveChart {...storyLorenzAxisLabels} series={multiSeries} />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;

export const MultiSeriesWithComparisons = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure legend={<ContinuousLineChartLegend series={multiSeries} showEqualityLine />}>
        <LorenzCurveChart
          {...storyLorenzAxisLabels}
          series={multiSeries}
          TooltipContent={createStoryContinuousLineHoverWithComparisons(multiSeries)}
        />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;

export const WithoutEqualityLine = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure
        legend={<ContinuousLineChartLegend series={baselineSeries} showEqualityLine={false} />}
      >
        <LorenzCurveChart
          {...storyLorenzAxisLabels}
          series={baselineSeries}
          showEqualityLine={false}
        />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;

export const Empty = {
  render: () => (
    <ChartStoryHost>
      <LorenzCurveChart
        {...storyLorenzAxisLabels}
        series={[]}
        showEqualityLine
        emptyState="No curve data."
      />
    </ChartStoryHost>
  ),
} satisfies Story;
