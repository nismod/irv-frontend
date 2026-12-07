import type { Meta, StoryObj } from '@storybook/react-vite';

import type { TypeStep } from '@/lib/mukhda/utils/typography/typeScale';
import { formatCompact } from '@/lib/playfair/format/engine/compact';

import { SignedDelta } from './SignedDelta';

const meta = {
  component: SignedDelta,
  title: 'figure/SignedDelta',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    step: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'label',
        'body',
        'meta',
        'micro',
        'data',
      ] satisfies TypeStep[],
    },
    children: {
      control: false,
    },
  },
  args: {
    value: 2.4,
    step: 'data',
  },
} satisfies Meta<typeof SignedDelta>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Positive = {
  args: {
    suffix: '%',
  },
} satisfies Story;

export const Negative = {
  args: {
    value: -1.2,
    suffix: '%',
  },
} satisfies Story;

export const Zero = {
  args: {
    value: 0,
  },
} satisfies Story;

/** Unsigned compact digits from `formatCompact`; `SignedDelta` writes the sign. */
export const CompactDigits = {
  args: {
    value: -1500,
  },
  render: (args) => <SignedDelta {...args}>{formatCompact(Math.abs(args.value))}</SignedDelta>,
} satisfies Story;

export const PercentPoints = {
  args: {
    suffix: ' pp',
  },
} satisfies Story;

export const Micro = {
  args: {
    suffix: '%',
    step: 'micro',
  },
} satisfies Story;

export const NonFinite = {
  args: {
    value: Number.NaN,
  },
} satisfies Story;
