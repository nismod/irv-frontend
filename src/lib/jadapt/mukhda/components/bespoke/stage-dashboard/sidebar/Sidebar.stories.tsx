import type { Meta, StoryObj } from '@storybook/react-vite';

import { useDrawerRailSelection } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/useDrawerRailSelection';
import { StageBleed } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StageBleed';
import { StagePresentationLanding } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StagePresentationLanding';
import { StageStoryDrawerSlot } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryDrawerSlot';
import {
  stageStoryBodyClassName,
  stageStoryDecorator,
  stageStoryParameters,
  StageStoryStage,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import {
  storyDrawerOptions,
  storyPinnedRailItems,
  storyRailGroups,
  storyScrollDrawers,
  type StoryDrawer,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryRailConfig';
import { PrimaryScrollPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/PrimaryScrollPanel';
import {
  isScrollPresentation,
  presentationForDrawer,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { Sidebar } from './Sidebar';

type SidebarStoryArgs = {
  activeDrawer: StoryDrawer;
  drawerOpen: boolean;
  showDrawerPanel: boolean;
};

function renderSidebar({
  activeDrawer,
  drawerOpen,
  showDrawerPanel,
  onDrawerChange,
  animate = false,
}: SidebarStoryArgs & {
  onDrawerChange: (drawer: StoryDrawer) => void;
  animate?: boolean;
}) {
  const presentation = presentationForDrawer(activeDrawer, storyScrollDrawers);
  const scroll = isScrollPresentation(presentation);

  return (
    <StageStoryStage variant="plain">
      <div className={cn(stageStoryBodyClassName, scroll && 'flex-row')}>
        {!scroll ? <StageBleed className="absolute inset-0" /> : null}
        <Sidebar
          layout="flow"
          drawerPanelVisible={showDrawerPanel && !scroll}
          drawerOpen={drawerOpen}
          animate={animate}
          activeDrawer={activeDrawer}
          onDrawerChange={onDrawerChange}
          groups={storyRailGroups}
          pinnedItems={storyPinnedRailItems}
          drawer={<StageStoryDrawerSlot activeDrawer={activeDrawer} />}
        />
        {scroll ? (
          <PrimaryScrollPanel>
            <StagePresentationLanding />
          </PrimaryScrollPanel>
        ) : null}
      </div>
    </StageStoryStage>
  );
}

const meta = {
  component: Sidebar,
  title: 'components/bespoke/stage-dashboard/sidebar/Sidebar',
  tags: ['autodocs'],
  parameters: {
    ...stageStoryParameters,
    controls: {
      exclude: [
        'drawer',
        'groups',
        'pinnedItems',
        'layout',
        'className',
        'showDrawerPanel',
        'onDrawerChange',
        'animate',
      ],
    },
  },
  decorators: [stageStoryDecorator],
  argTypes: {
    activeDrawer: { control: 'select', options: storyDrawerOptions },
    drawerOpen: { control: 'boolean' },
    showDrawerPanel: { control: 'boolean' },
  },
  args: {
    activeDrawer: 'layers',
    drawerOpen: true,
    showDrawerPanel: true,
  },
  render: (args: SidebarStoryArgs) => renderSidebar({ ...args, onDrawerChange: () => undefined }),
} satisfies Omit<Meta<SidebarStoryArgs>, 'component'> & {
  component: typeof Sidebar;
};

export default meta;
type Story = StoryObj<Meta<SidebarStoryArgs>>;

export const Default = {} satisfies Story;

export const WithoutDrawer = {
  args: {
    activeDrawer: 'overview',
    showDrawerPanel: false,
  },
  argTypes: {
    drawerOpen: { table: { disable: true } },
  },
} satisfies Story;

export const DrawerCollapsed = {
  args: {
    drawerOpen: false,
  },
} satisfies Story;

function ControlledStory(args: SidebarStoryArgs) {
  const { activeDrawer, drawerOpen, animate, onDrawerChange } = useDrawerRailSelection({
    initialDrawer: args.activeDrawer,
    initialDrawerOpen: args.drawerOpen,
    scrollDrawers: storyScrollDrawers,
  });

  return renderSidebar({
    ...args,
    activeDrawer,
    drawerOpen,
    onDrawerChange,
    animate,
  });
}

export const Controlled = {
  render: (args: SidebarStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
