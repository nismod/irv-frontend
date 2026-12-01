import type { Meta, StoryObj } from '@storybook/react-vite';

import { SurfaceTitle } from './SurfaceTitle';

const meta = {
  component: SurfaceTitle,
  title: 'components/bespoke/typography/SurfaceTitle',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    level: {
      control: 'select',
      options: ['display', 'primary', 'secondary'],
    },
    children: {
      control: 'text',
    },
  },
  args: {
    level: 'primary',
    children: 'Settings',
  },
} satisfies Meta<typeof SurfaceTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Display = {
  args: {
    level: 'display',
    children: 'Page title',
  },
} satisfies Story;

export const Primary = {} satisfies Story;

export const Secondary = {
  args: {
    level: 'secondary',
    children: 'Europe · 1875',
  },
} satisfies Story;
