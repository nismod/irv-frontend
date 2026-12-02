import type { Meta, StoryObj } from '@storybook/react-vite';

import { ContinuousColorLegend } from '@/lib/playfair/legend/continuous/ContinuousColorLegend';

import { LegendStoryMeasuredHost } from '@/.storybook/legendStoryFixtures';

import { LegendFrame } from './LegendFrame';
import { LegendTitle } from './LegendTitle';

const SAMPLE_STOPS = [
  { offset: '0%', color: '#ffffcc' },
  { offset: '50%', color: '#41b6c4' },
  { offset: '100%', color: '#253494' },
];

type LegendFrameStoryArgs = {
  showHeader: boolean;
};

const meta = {
  component: LegendFrame,
  title: 'legend/shared/LegendFrame',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    showHeader: {
      control: 'boolean',
      table: { category: 'Story' },
    },
  },
  args: {
    showHeader: true,
  },
  render: ({ showHeader }: LegendFrameStoryArgs) => (
    <LegendStoryMeasuredHost>
      {(barWidth) => (
        <LegendFrame
          className="w-full"
          header={
            showHeader ? (
              <LegendTitle info="Observed values in the current map viewport.">
                Population density
              </LegendTitle>
            ) : undefined
          }
        >
          <ContinuousColorLegend
            barWidth={barWidth}
            stops={SAMPLE_STOPS}
            minLabel="0"
            maxLabel="100"
          />
        </LegendFrame>
      )}
    </LegendStoryMeasuredHost>
  ),
} satisfies Omit<Meta<LegendFrameStoryArgs>, 'component'> & {
  component: typeof LegendFrame;
};

export default meta;
type Story = StoryObj<Meta<LegendFrameStoryArgs>>;

export const Default = {} satisfies Story;

export const HostedBodyOnly = {
  args: {
    showHeader: false,
  },
} satisfies Story;
