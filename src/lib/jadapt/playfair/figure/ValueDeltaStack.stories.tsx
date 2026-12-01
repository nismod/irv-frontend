import type { Meta, StoryObj } from '@storybook/react-vite';

import { SignedDelta } from './SignedDelta';
import { ValueDeltaStack } from './ValueDeltaStack';

const meta = {
  component: ValueDeltaStack,
  title: 'figure/ValueDeltaStack',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    value: { control: false },
    delta: { control: false },
  },
} satisfies Meta<typeof ValueDeltaStack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: () => (
    <ValueDeltaStack value="1,240" delta={<SignedDelta value={2.4} step="micro" suffix="%" />} />
  ),
} as unknown as Story;

/** Share or rate: value in percent, delta in percentage points. */
export const PercentPoints = {
  render: () => (
    <ValueDeltaStack value="12.4%" delta={<SignedDelta value={2.4} step="micro" suffix=" pp" />} />
  ),
} as unknown as Story;

export const ValueOnly = {
  render: () => <ValueDeltaStack value="1,240" />,
} as unknown as Story;

export const Empty = {
  render: () => <ValueDeltaStack value={null} />,
} as unknown as Story;
