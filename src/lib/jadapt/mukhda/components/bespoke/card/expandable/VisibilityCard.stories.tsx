import type { Meta, StoryObj } from '@storybook/react-vite';

import { VisibilityCard } from '@/lib/mukhda/components/bespoke/card/expandable/VisibilityCard';

const meta = {
  title: 'components/bespoke/card/expandable/VisibilityCard',
  component: VisibilityCard,
  tags: ['autodocs'],
  args: {
    title: 'Card title',
    description: 'Trigger description.',
    visible: false,
    onVisibleChange: () => undefined,
  },
  argTypes: {
    children: { control: false },
    headerLinks: { control: false },
    headerAccessory: { control: false },
    detail: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof VisibilityCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Hidden = {} satisfies Story;

export const Visible = {
  args: {
    visible: true,
    children: 'Card body.',
  },
} satisfies Story;

export const Busy = {
  args: {
    visible: true,
    busy: true,
    children: 'Card body.',
  },
} satisfies Story;

export const BusyHidden = {
  args: {
    visible: false,
    busy: true,
  },
} satisfies Story;

export const Error = {
  args: {
    visible: true,
    error: true,
    errorDetail: 'Could not load this item.',
    children: 'Card body.',
  },
} satisfies Story;

export const ErrorHidden = {
  args: {
    visible: false,
    error: true,
    errorDetail: 'Could not load this item.',
  },
} satisfies Story;

const LONG_TITLE =
  'Relative wealth index population-weighted average across subnational administrative units';

export const BusyLongTitle = {
  args: {
    title: LONG_TITLE,
    visible: true,
    busy: true,
    children: 'Card body.',
  },
} satisfies Story;

export const ErrorLongTitle = {
  args: {
    title: LONG_TITLE,
    visible: true,
    error: true,
    errorDetail: 'Could not load this item.',
    children: 'Card body.',
  },
} satisfies Story;
