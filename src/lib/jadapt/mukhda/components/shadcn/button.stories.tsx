import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sun } from 'lucide-react';

import { Button } from './button';

const meta = {
  component: Button,
  title: 'components/shadcn/button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link', 'plain'],
    },
    size: {
      control: 'select',
      options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
    },
    disabled: {
      control: 'boolean',
    },
    children: {
      control: 'text',
    },
  },
  args: {
    variant: 'outline',
    size: 'sm',
    disabled: false,
    children: 'Button',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Primary = {
  args: {
    variant: 'default',
    children: 'Primary',
  },
} satisfies Story;

export const Ghost = {
  args: {
    variant: 'ghost',
    children: 'Ghost',
  },
} satisfies Story;

/** Icon control. Hover changes the stroke and does not fill. */
export const Plain = {
  render: () => (
    <Button variant="plain" size="icon" aria-label="Plain" className="text-muted-foreground">
      <Sun />
    </Button>
  ),
} satisfies Story;
