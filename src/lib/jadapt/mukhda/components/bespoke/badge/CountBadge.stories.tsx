import type { Meta, StoryObj } from '@storybook/react-vite';

import { CountBadge, type CountBadgeSize, type CountBadgeVariant } from './CountBadge';

type CountBadgeCapMode = 'default' | 'none';

type CountBadgeStoryArgs = {
  size: CountBadgeSize;
  variant: CountBadgeVariant;
  value: number;
  capMode: CountBadgeCapMode;
};

function CountBadgeStory({ size, variant, value, capMode }: CountBadgeStoryArgs) {
  return (
    <CountBadge
      size={size}
      variant={variant}
      value={value}
      cap={capMode === 'none' ? false : undefined}
    />
  );
}

const meta = {
  component: CountBadge,
  title: 'components/bespoke/badge/CountBadge',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['tab', 'rail'],
    },
    variant: {
      control: 'select',
      options: ['default', 'muted'],
    },
    value: {
      control: { type: 'number', min: 0, max: 200, step: 1 },
    },
    capMode: {
      control: 'select',
      options: ['default', 'none'],
    },
  },
  args: {
    size: 'tab',
    variant: 'default',
    value: 3,
    capMode: 'default',
  },
  render: (args: CountBadgeStoryArgs) => <CountBadgeStory {...args} />,
} satisfies Omit<Meta<CountBadgeStoryArgs>, 'component'> & {
  component: typeof CountBadge;
};

export default meta;
type Story = StoryObj<Meta<CountBadgeStoryArgs>>;

export const Default = {} satisfies Story;

export const TabMuted = {
  args: {
    variant: 'muted',
  },
} satisfies Story;

export const TabTwoDigits = {
  args: {
    value: 12,
  },
} satisfies Story;

export const TabCapped = {
  args: {
    value: 100,
  },
} satisfies Story;

export const TabUncapped = {
  args: {
    value: 128,
    capMode: 'none',
  },
} satisfies Story;

export const RailSize = {
  args: {
    size: 'rail',
    value: 12,
  },
} satisfies Story;
