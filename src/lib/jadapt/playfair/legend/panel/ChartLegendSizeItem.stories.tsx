import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import { ChartLegend } from '@/lib/playfair/legend/panel/ChartLegend';
import { CHART_SEGMENT_COLORS } from '@/lib/playfair/legend/panel/chartLegendColors';
import { ChartLegendSegmentItems } from '@/lib/playfair/legend/panel/ChartLegendSegmentItems';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import { LegendStoryIntrinsicHost } from '@/.storybook/legendStoryFixtures';

const meta = {
  component: ChartLegendSizeItem as ComponentType,
  title: 'legend/panel/ChartLegendSizeItem',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Uncolored magnitude key (bar length). */
export const SizeOnly = {
  render: () => (
    <LegendStoryIntrinsicHost>
      <ChartLegend>
        <ChartLegendSizeItem sizeLabel="Population" />
      </ChartLegend>
    </LegendStoryIntrinsicHost>
  ),
} satisfies Story;

/** Length and fill encode the same metric. */
export const SizeAndColor = {
  render: () => (
    <LegendStoryIntrinsicHost>
      <ChartLegend>
        <ChartLegendSizeItem sizeLabel="Travel time (min)" color={CHART_SEGMENT_COLORS[0]} />
      </ChartLegend>
    </LegendStoryIntrinsicHost>
  ),
} satisfies Story;

/** Size key beside categorical segments — typical figure-panel legend. */
export const WithSegmentKeys = {
  render: () => (
    <LegendStoryIntrinsicHost>
      <ChartLegend>
        <ChartLegendSizeItem sizeLabel="Share of total" />
        <ChartLegendSegmentItems
          segments={[
            { id: 'a', label: 'A', color: CHART_SEGMENT_COLORS[0] },
            { id: 'b', label: 'B', color: CHART_SEGMENT_COLORS[1] },
            { id: 'c', label: 'C', color: CHART_SEGMENT_COLORS[2] },
          ]}
        />
      </ChartLegend>
    </LegendStoryIntrinsicHost>
  ),
} satisfies Story;
