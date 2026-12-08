import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlert, CircleSlash } from 'lucide-react';

import { Spinner } from '@/lib/mukhda/components/shadcn/spinner';

import { StatusNote } from './StatusNote';

const meta = {
  component: StatusNote,
  title: 'components/bespoke/status/StatusNote',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof StatusNote>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A wait, as `LoadingNote` renders it. The spinner is decorative. */
export const Loading = {
  args: {
    role: 'status',
    icon: <Spinner role="presentation" aria-hidden aria-label={undefined} />,
    children: 'Loading',
  },
} satisfies Story;

/** A settled empty list. */
export const Empty = {
  args: {
    icon: <CircleSlash />,
    children: 'None',
  },
} satisfies Story;

/** A failed load, in the same place and type as the wait it replaces. */
export const Unavailable = {
  args: {
    icon: <CircleAlert />,
    children: 'Unavailable',
    role: 'status',
  },
} satisfies Story;
