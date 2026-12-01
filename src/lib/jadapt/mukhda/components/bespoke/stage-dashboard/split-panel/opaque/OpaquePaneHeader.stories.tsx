import type { Meta, StoryObj } from '@storybook/react-vite';

import { CountBadge } from '@/lib/mukhda/components/bespoke/badge/CountBadge';

import { OpaquePaneHeader } from './OpaquePaneHeader';

type OpaquePaneHeaderStoryArgs = {
  title: string;
  subtitle: string;
  busy: boolean;
  error: boolean;
};

function storyTrailing() {
  return (
    <div className="flex flex-wrap items-center gap-(--muk-size-space-xs)">
      <CountBadge value={3} />
    </div>
  );
}

const meta = {
  component: OpaquePaneHeader,
  title: 'components/bespoke/stage-dashboard/split-panel/opaque/OpaquePaneHeader',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['trailing', 'errorDetail'],
    },
  },
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    busy: { control: 'boolean' },
    error: { control: 'boolean' },
  },
  args: {
    title: 'Selected item',
    subtitle: '',
    busy: false,
    error: false,
  },
  render: ({ title, subtitle, busy, error }: OpaquePaneHeaderStoryArgs) => (
    <OpaquePaneHeader
      title={title || undefined}
      subtitle={subtitle || undefined}
      busy={busy}
      error={error}
      errorDetail={error ? 'Could not load this item.' : undefined}
    />
  ),
} satisfies Omit<Meta<OpaquePaneHeaderStoryArgs>, 'component'> & {
  component: typeof OpaquePaneHeader;
};

export default meta;
type Story = StoryObj<Meta<OpaquePaneHeaderStoryArgs>>;

export const Default = {} satisfies Story;

export const WithSubtitle = {
  args: {
    subtitle: 'Region',
  },
} satisfies Story;

/** Title-row end slot. Stories compose chips; the header does not import them. */
export const WithTrailing = {
  render: ({ title }: OpaquePaneHeaderStoryArgs) => (
    <OpaquePaneHeader title={title || undefined} trailing={storyTrailing()} />
  ),
} satisfies Story;

export const WithSubtitleAndTrailing = {
  args: {
    subtitle: 'Region',
  },
  render: ({ title, subtitle }: OpaquePaneHeaderStoryArgs) => (
    <OpaquePaneHeader
      title={title || undefined}
      subtitle={subtitle || undefined}
      trailing={storyTrailing()}
    />
  ),
} satisfies Story;

export const Busy = {
  args: {
    busy: true,
  },
} satisfies Story;

export const BusyWithTrailing = {
  args: {
    subtitle: 'Region',
    busy: true,
  },
  render: ({ title, subtitle, busy }: OpaquePaneHeaderStoryArgs) => (
    <OpaquePaneHeader
      title={title || undefined}
      subtitle={subtitle || undefined}
      busy={busy}
      trailing={storyTrailing()}
    />
  ),
} satisfies Story;

export const Error = {
  args: {
    error: true,
  },
} satisfies Story;

export const ErrorWithTrailing = {
  args: {
    subtitle: 'Region',
    error: true,
  },
  render: ({ title, subtitle, error }: OpaquePaneHeaderStoryArgs) => (
    <OpaquePaneHeader
      title={title || undefined}
      subtitle={subtitle || undefined}
      error={error}
      errorDetail="Could not load this item."
      trailing={storyTrailing()}
    />
  ),
} satisfies Story;

const LONG_TITLE =
  'Mozambique: Capital stock residential and non-residential infrastructure totals';

export const BusyLongTitle = {
  args: {
    title: LONG_TITLE,
    busy: true,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Story;

export const ErrorLongTitle = {
  args: {
    title: LONG_TITLE,
    error: true,
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Story;

export const Empty = {
  render: () => <OpaquePaneHeader />,
} satisfies Story;
