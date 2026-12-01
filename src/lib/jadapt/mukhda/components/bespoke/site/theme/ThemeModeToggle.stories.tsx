import type { Meta, StoryObj } from '@storybook/react-vite';

import { ThemeModeToggle } from './ThemeModeToggle';

const meta = {
  component: ThemeModeToggle,
  title: 'components/bespoke/site/theme/ThemeModeToggle',
  tags: ['autodocs'],
} satisfies Meta<typeof ThemeModeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Click the toggle, or use the Theme toolbar above the canvas. */
export const Default = {} satisfies Story;
