import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlPanel';

import { SidebarToggle } from './SidebarToggle';

type SidebarToggleStoryArgs = {
  drawerOpen: boolean;
  ariaLabel: string;
  disabled: boolean;
};

const meta = {
  component: SidebarToggle,
  title: 'components/bespoke/stage-dashboard/shell/SidebarToggle',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: {
      exclude: ['onClick', 'tooltipLabel'],
    },
  },
  argTypes: {
    drawerOpen: { control: 'boolean' },
    ariaLabel: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    drawerOpen: true,
    ariaLabel: 'Toggle sidebar',
    disabled: false,
  },
  render: ({ drawerOpen, ariaLabel, disabled }: SidebarToggleStoryArgs) => (
    <ControlPanel>
      <SidebarToggle
        drawerOpen={drawerOpen}
        ariaLabel={ariaLabel}
        disabled={disabled}
        onClick={() => undefined}
      />
    </ControlPanel>
  ),
} satisfies Omit<Meta<SidebarToggleStoryArgs>, 'component'> & {
  component: typeof SidebarToggle;
};

export default meta;
type Story = StoryObj<Meta<SidebarToggleStoryArgs>>;

export const Default = {} satisfies Story;

export const DrawerCollapsed = {
  args: {
    drawerOpen: false,
  },
} satisfies Story;

export const Disabled = {
  args: {
    disabled: true,
  },
} satisfies Story;

/** Local open state for icon demo only — not stage chrome. */
export const Controlled = {
  render: function ControlledStory({ ariaLabel, disabled }: SidebarToggleStoryArgs) {
    const [drawerOpen, setDrawerOpen] = useState(true);

    return (
      <ControlPanel>
        <SidebarToggle
          drawerOpen={drawerOpen}
          ariaLabel={ariaLabel}
          disabled={disabled}
          onClick={() => setDrawerOpen((open) => !open)}
        />
      </ControlPanel>
    );
  },
} satisfies Story;
