import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlert } from 'lucide-react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { LegendFrame } from './LegendFrame';
import { LegendStatusRow } from './LegendStatusRow';
import { LegendTitle } from './LegendTitle';

const meta = {
  component: LegendStatusRow,
  title: 'legend/shared/LegendStatusRow',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <LegendFrame className="w-full" header={<LegendTitle>Population density</LegendTitle>}>
          <Story />
        </LegendFrame>
      </div>
    ),
  ],
} satisfies Meta<typeof LegendStatusRow>;

export default meta;

type Story = StoryObj<typeof LegendStatusRow>;

export const Loading: Story = {
  render: () => (
    <LegendStatusRow>
      <TypeText as="p" step="body" emphasis="muted">
        Loading…
      </TypeText>
    </LegendStatusRow>
  ),
};

export const Empty: Story = {
  render: () => (
    <LegendStatusRow>
      <TypeText as="p" step="body" emphasis="muted">
        No data
      </TypeText>
    </LegendStatusRow>
  ),
};

export const Unavailable: Story = {
  render: () => (
    <LegendStatusRow
      leading={<CircleAlert className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />}
    >
      <TypeText as="p" step="body" emphasis="muted">
        Data unavailable
      </TypeText>
    </LegendStatusRow>
  ),
};
