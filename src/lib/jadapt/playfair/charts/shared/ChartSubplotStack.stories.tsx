import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import { sharedBarValueDomain } from '@/lib/playfair/charts/band/bar/sharedBarValueDomain';
import { CHART_SEGMENT_COLORS } from '@/lib/playfair/charts/legend/chartLegendColors';
import { ChartLegendSizeItem } from '@/lib/playfair/charts/legend/ChartLegendSizeItem';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

import { ChartStoryHost } from '@/.storybook/chartStoryFixtures';

import { ChartSection } from './ChartSection';
import { ChartSubplot } from './ChartSubplot';
import { ChartSubplotStack } from './ChartSubplotStack';

const meta = {
  component: ChartSubplotStack as ComponentType,
  title: 'charts/shared/ChartSubplotStack',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

const northItems: BarItem[] = [
  { id: 'n-low', label: 'Low', value: 12, color: CHART_SEGMENT_COLORS[0] },
  { id: 'n-mid', label: 'Mid', value: 28, color: CHART_SEGMENT_COLORS[0] },
  { id: 'n-high', label: 'High', value: 41, color: CHART_SEGMENT_COLORS[0] },
];

const southItems: BarItem[] = [
  { id: 's-low', label: 'Low', value: 8, color: CHART_SEGMENT_COLORS[1] },
  { id: 's-mid', label: 'Mid', value: 19, color: CHART_SEGMENT_COLORS[1] },
  { id: 's-high', label: 'High', value: 33, color: CHART_SEGMENT_COLORS[1] },
];

/** Shared domain + stable horizontal gutters → equal values read as equal lengths. */
const xDomain = sharedBarValueDomain(northItems, southItems);

/** Two titled bar plots under one figure, sharing a value domain. */
export const SharedDomainBars = {
  render: () => (
    <ChartStoryHost>
      <ForegroundPanel aria-label="Grouped counts">
        <ChartSection
          title="Grouped Counts"
          subtitle="Demo place · shared scale"
          legend={<ChartLegendSizeItem sizeLabel="counts" />}
        >
          <ChartSubplotStack>
            <ChartSubplot title="North">
              <BarChart
                orientation="horizontal"
                items={northItems}
                xDomain={xDomain}
                ariaLabel="Grouped Counts · North"
              />
            </ChartSubplot>
            <ChartSubplot title="South">
              <BarChart
                orientation="horizontal"
                items={southItems}
                xDomain={xDomain}
                ariaLabel="Grouped Counts · South"
              />
            </ChartSubplot>
          </ChartSubplotStack>
        </ChartSection>
      </ForegroundPanel>
    </ChartStoryHost>
  ),
} satisfies Story;
