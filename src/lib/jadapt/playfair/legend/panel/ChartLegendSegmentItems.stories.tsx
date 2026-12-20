import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';
import { useState } from 'react';

import { ChartLegend } from '@/lib/playfair/legend/panel/ChartLegend';
import { CHART_SEGMENT_COLORS } from '@/lib/playfair/legend/panel/chartLegendColors';
import { ChartLegendSegmentItems } from '@/lib/playfair/legend/panel/ChartLegendSegmentItems';

import { LegendStoryIntrinsicHost } from '@/.storybook/legendStoryFixtures';

const segments = [
  { id: 'a', label: 'Residential', color: CHART_SEGMENT_COLORS[0] },
  { id: 'b', label: 'Commercial', color: CHART_SEGMENT_COLORS[1] },
  { id: 'c', label: 'Industrial', color: CHART_SEGMENT_COLORS[2] },
];

const meta = {
  component: ChartLegendSegmentItems as ComponentType,
  title: 'legend/panel/ChartLegendSegmentItems',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Read-only categorical color keys (stacked / Mix). */
export const ReadOnly = {
  render: () => (
    <LegendStoryIntrinsicHost>
      <ChartLegend>
        <ChartLegendSegmentItems segments={segments} />
      </ChartLegend>
    </LegendStoryIntrinsicHost>
  ),
} satisfies Story;

/** Selectable rows with pin emphasize + dismiss-to-whole. */
export const SelectableWithDismiss = {
  render: function SelectableWithDismissStory() {
    const [selectedId, setSelectedId] = useState<string | null>('a');
    return (
      <LegendStoryIntrinsicHost>
        <ChartLegend>
          <ChartLegendSegmentItems
            segments={segments}
            selectedId={selectedId}
            onItemSelect={setSelectedId}
            onDismiss={() => setSelectedId(null)}
            dismissLabel="Clear segment"
          />
        </ChartLegend>
      </LegendStoryIntrinsicHost>
    );
  },
} satisfies Story;
