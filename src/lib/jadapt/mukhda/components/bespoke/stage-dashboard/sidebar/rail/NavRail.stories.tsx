import type { Meta, StoryObj } from '@storybook/react-vite';
import { CameraIcon, FlaskConicalIcon, Globe2Icon, MapIcon, SettingsIcon } from 'lucide-react';
import { useState } from 'react';

import {
  stageStoryDecorator,
  stageStoryFrameStyle,
  stageStoryParameters,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';

import type { NavRailGroup, NavRailItem } from './NavRail';
import { NavRail } from './NavRail';

type StoryDrawer = 'overview' | 'layers' | 'sources' | 'sandbox' | 'settings';

const railItems: readonly NavRailItem<StoryDrawer>[] = [
  { value: 'overview', label: 'Overview', icon: <CameraIcon /> },
  { value: 'layers', label: 'Layers', icon: <MapIcon /> },
  { value: 'sources', label: 'Sources', icon: <Globe2Icon /> },
  { value: 'sandbox', label: 'Sandbox', icon: <FlaskConicalIcon /> },
];

const pinnedItems: readonly NavRailItem<StoryDrawer>[] = [
  { value: 'settings', label: 'Settings', icon: <SettingsIcon /> },
];

const railGroups: readonly NavRailGroup<StoryDrawer>[] = [{ items: railItems }];

type NavRailStoryArgs = {
  showPinnedItems: boolean;
  activeDrawer: StoryDrawer;
};

function renderNavRail({
  showPinnedItems,
  activeDrawer,
  onChange,
}: NavRailStoryArgs & { onChange: (drawer: StoryDrawer) => void }) {
  return (
    <div
      className="flex min-h-0 w-(--muk-stage-rail-width) overflow-hidden"
      style={stageStoryFrameStyle}
    >
      <NavRail
        className="h-full w-full"
        groups={railGroups}
        pinnedItems={showPinnedItems ? pinnedItems : undefined}
        value={activeDrawer}
        onChange={onChange}
      />
    </div>
  );
}

const meta = {
  component: NavRail,
  title: 'components/bespoke/stage-dashboard/sidebar/rail/NavRail',
  tags: ['autodocs'],
  parameters: {
    ...stageStoryParameters,
    controls: {
      exclude: ['groups', 'pinnedItems', 'value', 'onChange', 'className'],
    },
  },
  decorators: [stageStoryDecorator],
  argTypes: {
    showPinnedItems: { control: 'boolean' },
    activeDrawer: {
      control: 'select',
      options: ['overview', 'layers', 'sources', 'sandbox', 'settings'],
    },
  },
  args: {
    showPinnedItems: false,
    activeDrawer: 'overview',
  },
  render: (args: NavRailStoryArgs) => renderNavRail({ ...args, onChange: () => undefined }),
} satisfies Omit<Meta<NavRailStoryArgs>, 'component'> & {
  component: typeof NavRail;
};

export default meta;
type Story = StoryObj<Meta<NavRailStoryArgs>>;

export const Default = {} satisfies Story;

export const WithPinnedItems = {
  args: { showPinnedItems: true },
} satisfies Story;

/** Corner count on a destination — product supplies meaning via `badgeAriaLabel`. */
export const WithBadgeCounts = {
  render: (args: NavRailStoryArgs) => {
    const groups: readonly NavRailGroup<StoryDrawer>[] = [
      {
        items: [
          railItems[0],
          {
            ...railItems[1],
            badgeCount: 2,
            badgeAriaLabel: '2 selected',
          },
          railItems[2],
          railItems[3],
        ],
      },
    ];

    return (
      <div
        className="flex min-h-0 w-(--muk-stage-rail-width) overflow-hidden"
        style={stageStoryFrameStyle}
      >
        <NavRail
          className="h-full w-full"
          groups={groups}
          pinnedItems={args.showPinnedItems ? pinnedItems : undefined}
          value={args.activeDrawer}
          onChange={() => undefined}
        />
      </div>
    );
  },
} satisfies Story;

function ControlledStory(args: NavRailStoryArgs) {
  const [activeDrawer, setActiveDrawer] = useState(args.activeDrawer);

  return renderNavRail({ ...args, activeDrawer, onChange: setActiveDrawer });
}

export const Controlled = {
  render: (args: NavRailStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
