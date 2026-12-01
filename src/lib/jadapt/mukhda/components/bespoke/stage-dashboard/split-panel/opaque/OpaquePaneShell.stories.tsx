import type { Meta, StoryObj } from '@storybook/react-vite';

import { StoryOpaquePaneBody } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/splitPanelStoryFixtures';

import { OpaquePaneHeader } from './OpaquePaneHeader';
import { OpaquePaneShell } from './OpaquePaneShell';

const meta = {
  component: OpaquePaneShell,
  title: 'components/bespoke/stage-dashboard/split-panel/opaque/OpaquePaneShell',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['header', 'children'],
    },
  },
  decorators: [
    (Story) => (
      <div className="h-80 w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    header: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof OpaquePaneShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BodyOnly = {
  render: () => (
    <OpaquePaneShell>
      <StoryOpaquePaneBody />
    </OpaquePaneShell>
  ),
} satisfies Story;

/** Header and body share one pane scroller. */
export const WithHeader = {
  render: () => (
    <OpaquePaneShell header={<OpaquePaneHeader title="Selected item" subtitle="Region" />}>
      <StoryOpaquePaneBody title={null} />
    </OpaquePaneShell>
  ),
} satisfies Story;
