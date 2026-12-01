import type { Meta, StoryObj } from '@storybook/react-vite';

import { ThemeModeToggle } from './ThemeModeToggle';

const meta = {
  component: ThemeModeToggle,
  title: 'components/bespoke/site/theme/ThemeModeToggle',
  tags: ['autodocs'],
} satisfies Meta<typeof ThemeModeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Prefer the Storybook Theme toolbar for cross-story flips; this tests the control itself. */
export const Default = {} satisfies Story;
