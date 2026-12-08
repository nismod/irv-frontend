import type { Meta, StoryObj } from '@storybook/react-vite';

import { useDrawerRailSelection } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/useDrawerRailSelection';

import { ControlPanel } from '../generic/ControlPanel';
import { SidebarToggle } from './SidebarToggle';

const storyScrollDrawers = new Set(['demo'] as const);

type SidebarToggleStoryArgs = {
  drawerOpen: boolean;
  ariaLabel: string;
  disabled: boolean;
};

const meta = {
  component: SidebarToggle,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/SidebarToggle',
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

function ControlledStory({ ariaLabel, disabled }: SidebarToggleStoryArgs) {
  const { drawerOpen, toggleDrawer } = useDrawerRailSelection({
    initialDrawer: 'demo',
    scrollDrawers: storyScrollDrawers,
  });

  return (
    <ControlPanel>
      <SidebarToggle
        drawerOpen={drawerOpen}
        ariaLabel={ariaLabel}
        disabled={disabled}
        onClick={toggleDrawer}
      />
    </ControlPanel>
  );
}

export const Controlled = {
  render: (args: SidebarToggleStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
