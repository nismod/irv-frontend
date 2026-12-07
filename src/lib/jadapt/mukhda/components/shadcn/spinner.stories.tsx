import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/lib/mukhda/components/shadcn/button';

import { Spinner } from './spinner';

const meta = {
  component: Spinner,
  title: 'components/shadcn/spinner',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Small = {
  render: () => <Spinner className="size-3" />,
} satisfies Story;

export const Large = {
  render: () => <Spinner className="size-7" />,
} satisfies Story;

export const InButton = {
  render: () => (
    <Button type="button" disabled>
      <Spinner className="size-3.5" data-icon="inline-start" />
      Please wait…
    </Button>
  ),
} satisfies Story;
