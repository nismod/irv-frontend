import type { Meta, StoryObj } from '@storybook/react-vite';
import { BadgeCheck } from 'lucide-react';

import { Badge } from './badge';

const meta = {
  component: Badge,
  title: 'components/shadcn/badge',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
    },
    children: {
      control: 'text',
    },
  },
  args: {
    variant: 'default',
    children: 'Badge',
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Secondary = {
  args: {
    variant: 'secondary',
    children: 'Secondary',
  },
} satisfies Story;

export const Outline = {
  args: {
    variant: 'outline',
    children: 'Outline',
  },
} satisfies Story;

export const WithIcon = {
  render: (args) => (
    <Badge {...args}>
      <BadgeCheck data-icon="inline-start" />
      Verified
    </Badge>
  ),
  args: {
    variant: 'secondary',
    children: undefined,
  },
} satisfies Story;
