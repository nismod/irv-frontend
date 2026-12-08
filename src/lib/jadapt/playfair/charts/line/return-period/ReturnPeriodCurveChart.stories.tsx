import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';
import { useState } from 'react';

import { ContinuousLineChartLegend } from '@/lib/playfair/charts/line/shared/ContinuousLineChartLegend';
import { ChartFigure } from '@/lib/playfair/charts/shared/ChartFigure';
import type { ContinuousSeries } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { CHART_SEGMENT_COLORS } from '@/lib/playfair/legend/panel/chartLegendColors';

import { ChartStoryHost } from '@/.storybook/chartStoryFixtures';

import { ReturnPeriodCurveChart } from './ReturnPeriodCurveChart';

const meta = {
  component: ReturnPeriodCurveChart as ComponentType,
  title: 'charts/line/return-period/ReturnPeriodCurveChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

const floodSeries: ContinuousSeries[] = [
  {
    id: 'flooded-area',
    label: 'Flooded area',
    points: [
      { x: 10, y: 1200 },
      { x: 20, y: 2100 },
      { x: 50, y: 4800 },
      { x: 75, y: 6200 },
      { x: 100, y: 8100 },
      { x: 200, y: 12_400 },
      { x: 500, y: 18_900 },
    ],
    stroke: CHART_SEGMENT_COLORS[0],
  },
];

const multiSeries: ContinuousSeries[] = [
  ...floodSeries,
  {
    id: 'pin',
    label: 'Pinned region',
    points: [
      { x: 10, y: 400 },
      { x: 20, y: 700 },
      { x: 50, y: 1500 },
      { x: 75, y: 2100 },
      { x: 100, y: 2800 },
      { x: 200, y: 4100 },
      { x: 500, y: 6200 },
    ],
    stroke: 'oklch(0.72 0.14 200)',
  },
];

export const Default = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure legend={<ContinuousLineChartLegend series={floodSeries} />}>
        <ReturnPeriodCurveChart series={floodSeries} yAxisLabel="Flooded area (km²)" />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;

export const MultiSeries = {
  render: () => (
    <ChartStoryHost>
      <ChartFigure legend={<ContinuousLineChartLegend series={multiSeries} />}>
        <ReturnPeriodCurveChart series={multiSeries} yAxisLabel="Flooded area (km²)" />
      </ChartFigure>
    </ChartStoryHost>
  ),
} satisfies Story;

export const Empty = {
  render: () => (
    <ChartStoryHost>
      <ReturnPeriodCurveChart
        series={[]}
        xTickValues={[10, 20, 50, 75, 100, 200, 500]}
        emptyState="No data"
      />
    </ChartStoryHost>
  ),
} satisfies Story;

/** Tick / plot `onSelect` owns the year; `emphasizedX` is paint-only. */
export const SelectableYear = {
  render: function SelectableYearStory() {
    const [year, setYear] = useState(100);
    const ticks = [10, 20, 50, 75, 100, 200, 500];

    return (
      <ChartStoryHost>
        <ChartFigure legend={<ContinuousLineChartLegend series={floodSeries} />}>
          <ReturnPeriodCurveChart
            series={floodSeries}
            yAxisLabel="Flooded area (km²)"
            xTickValues={ticks}
            emphasizedX={year}
            onSelect={({ x }) => setYear(Math.round(x) === year ? 10 : Math.round(x))}
          />
        </ChartFigure>
      </ChartStoryHost>
    );
  },
} satisfies Story;
