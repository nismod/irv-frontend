import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import { ChartLegend } from '@/lib/playfair/charts/legend/ChartLegend';
import { CHART_SEGMENT_COLORS } from '@/lib/playfair/charts/legend/chartLegendColors';

import { ContinuousLineChartLegend } from './ContinuousLineChartLegend';

const meta = {
  component: ContinuousLineChartLegend as ComponentType,
  title: 'charts/legend/ContinuousLineChartLegend',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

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
  },
];

/** Return-period / single-series — no equality row. */
export const SeriesOnly = {
  render: () => (
    <ChartLegend>
      <ContinuousLineChartLegend series={series.slice(0, 1)} />
    </ChartLegend>
  ),
} satisfies Story;

/** Lorenz — equality guide plus series strokes. */
export const WithEqualityLine = {
  render: () => (
    <ChartLegend>
      <ContinuousLineChartLegend series={series} showEqualityLine />
    </ChartLegend>
  ),
} satisfies Story;
