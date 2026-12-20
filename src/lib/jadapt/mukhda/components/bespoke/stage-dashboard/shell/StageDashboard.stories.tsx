import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ReactNode } from 'react';

import { useDrawerRailSelection } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/useDrawerRailSelection';
import { StoryControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/controlsStoryFixtures';
import {
  StoryOpaquePaneBody,
  storySplitPanelSlots,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/splitPanelStoryFixtures';
import { StageBleed } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StageBleed';
import { StagePresentationLanding } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StagePresentationLanding';
import { StageStoryDrawerSlot } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryDrawerSlot';
import {
  stageStoryDecorator,
  stageStoryParameters,
  StageStoryStage,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import {
  storyPinnedRailItems,
  storyRailGroups,
  storyScrollDrawers,
  type StoryDrawer,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryRailConfig';
import { presentationForDrawer } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';
import { OpaquePaneHeader } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/opaque/OpaquePaneHeader';
import { SplitPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/SplitPanel';
import {
  DEFAULT_OPAQUE_HEIGHT_PX,
  DEFAULT_OPAQUE_WIDTH_PX,
  type SplitPanelPlacement,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';

import { StageDashboard } from './StageDashboard';

type StageDashboardStoryArgs = {
  activeDrawer: StoryDrawer;
  drawerOpen: boolean;
  opaqueOpen: boolean;
  placement: SplitPanelPlacement;
  opaqueWidthPx: number;
  opaqueHeightPx: number;
};

function renderStageDashboard({
  activeDrawer,
  drawerOpen,
  opaqueOpen,
  placement,
  opaqueWidthPx,
  opaqueHeightPx,
  onDrawerChange,
  onOpaqueWidthChange,
  onOpaqueHeightChange,
  animate = false,
  topLeft,
  opaqueHeader,
}: StageDashboardStoryArgs & {
  onDrawerChange: (drawer: StoryDrawer) => void;
  onOpaqueWidthChange?: (widthPx: number) => void;
  onOpaqueHeightChange?: (heightPx: number) => void;
  animate?: boolean;
  topLeft?: ReactNode;
  opaqueHeader?: ReactNode;
}) {
  const presentation = presentationForDrawer(activeDrawer, storyScrollDrawers);

  return (
    <StageStoryStage variant="plain">
      <StageDashboard
        position="absolute"
        presentation={presentation}
        stage={<StageBleed className="h-full w-full" />}
        primaryScrollPanel={<StagePresentationLanding />}
        drawerOpen={drawerOpen}
        animate={animate}
        activeDrawer={activeDrawer}
        onDrawerChange={onDrawerChange}
        groups={storyRailGroups}
        pinnedItems={storyPinnedRailItems}
        drawer={<StageStoryDrawerSlot activeDrawer={activeDrawer} />}
        overlayBesideSidebar={
          presentation === 'overlay' ? (
            <SplitPanel
              className="min-h-0 flex-1"
              animate={animate}
              {...storySplitPanelSlots}
              {...(topLeft !== undefined ? { topLeft } : {})}
              opaque={<StoryOpaquePaneBody title={opaqueHeader ? null : undefined} />}
              opaqueHeader={opaqueHeader}
              opaqueOpen={opaqueOpen}
              placement={placement}
              opaqueWidthPx={opaqueWidthPx}
              opaqueHeightPx={opaqueHeightPx}
              onOpaqueWidthChange={onOpaqueWidthChange}
              onOpaqueHeightChange={onOpaqueHeightChange}
            />
          ) : undefined
        }
      />
    </StageStoryStage>
  );
}

const meta = {
  component: StageDashboard,
  title: 'components/bespoke/stage-dashboard/shell/StageDashboard',
  tags: ['autodocs'],
  parameters: {
    ...stageStoryParameters,
    controls: {
      exclude: [
        'stage',
        'primaryScrollPanel',
        'drawer',
        'groups',
        'pinnedItems',
        'presentation',
        'className',
        'overlayBesideSidebar',
        'onDrawerChange',
        'animate',
      ],
    },
  },
  decorators: [stageStoryDecorator],
  argTypes: {
    activeDrawer: {
      control: 'select',
      options: ['layers', 'settings', 'overview'] as StoryDrawer[],
    },
    drawerOpen: { control: 'boolean' },
    opaqueOpen: { control: 'boolean' },
    placement: {
      control: 'select',
      options: ['right', 'bottom'],
    },
    opaqueWidthPx: {
      control: { type: 'number', min: 490, max: 960, step: 10 },
    },
    opaqueHeightPx: {
      control: { type: 'number', min: 120, max: 640, step: 10 },
    },
  },
  args: {
    activeDrawer: 'layers',
    drawerOpen: true,
    opaqueOpen: true,
    placement: 'right',
    opaqueWidthPx: DEFAULT_OPAQUE_WIDTH_PX,
    opaqueHeightPx: DEFAULT_OPAQUE_HEIGHT_PX,
  },
  render: function DefaultRender(args: StageDashboardStoryArgs) {
    return renderStageDashboard({
      ...args,
      onDrawerChange: () => undefined,
    });
  },
} satisfies Omit<Meta<StageDashboardStoryArgs>, 'component'> & {
  component: typeof StageDashboard;
};

export default meta;
type Story = StoryObj<Meta<StageDashboardStoryArgs>>;

export const Default = {} satisfies Story;

export const DrawerCollapsed = {
  args: {
    drawerOpen: false,
  },
} satisfies Story;

export const ScrollPresentation = {
  args: {
    activeDrawer: 'overview',
  },
} satisfies Story;

/** Opaque pane along the bottom edge. */
export const Bottom = {
  args: {
    placement: 'bottom',
  },
} satisfies Story;

export const TransparentOnly = {
  args: {
    opaqueOpen: false,
  },
} satisfies Story;

/** Header stays put while the opaque body scrolls. */
export const WithHeader = {
  render: function WithHeader(args: StageDashboardStoryArgs) {
    return renderStageDashboard({
      ...args,
      onDrawerChange: () => undefined,
      opaqueHeader: <OpaquePaneHeader title="Selected item" subtitle="Region" />,
    });
  },
} satisfies Story;

export const WithControlPanel = {
  render: function WithControlPanel(args: StageDashboardStoryArgs) {
    return renderStageDashboard({
      ...args,
      onDrawerChange: () => undefined,
      topLeft: (
        <StoryControlPanel
          activeDrawer={args.activeDrawer}
          drawerOpen={args.drawerOpen}
          onDrawerChange={() => undefined}
        />
      ),
    });
  },
} satisfies Story;

export const Controlled = {
  render: function Controlled(args: StageDashboardStoryArgs) {
    const { activeDrawer, drawerOpen, animate, onDrawerChange, presentation } =
      useDrawerRailSelection({
        initialDrawer: args.activeDrawer,
        initialDrawerOpen: args.drawerOpen,
        scrollDrawers: storyScrollDrawers,
      });
    const [opaqueOpen, setOpaqueOpen] = useState(args.opaqueOpen);
    const [placement, setPlacement] = useState(args.placement);
    const [opaqueWidthPx, setOpaqueWidthPx] = useState(args.opaqueWidthPx);
    const [opaqueHeightPx, setOpaqueHeightPx] = useState(args.opaqueHeightPx);

    return (
      <StageStoryStage variant="plain">
        <StageDashboard
          position="absolute"
          presentation={presentation}
          stage={<StageBleed className="h-full w-full" />}
          primaryScrollPanel={<StagePresentationLanding />}
          drawerOpen={drawerOpen}
          animate={animate}
          activeDrawer={activeDrawer}
          onDrawerChange={onDrawerChange}
          groups={storyRailGroups}
          pinnedItems={storyPinnedRailItems}
          drawer={<StageStoryDrawerSlot activeDrawer={activeDrawer} />}
          overlayBesideSidebar={
            presentation === 'overlay' ? (
              <SplitPanel
                className="min-h-0 flex-1"
                animate={animate}
                {...storySplitPanelSlots}
                topLeft={
                  <StoryControlPanel
                    activeDrawer={activeDrawer}
                    drawerOpen={drawerOpen}
                    onDrawerChange={onDrawerChange}
                    panelOpen={opaqueOpen}
                    placement={placement}
                    onPanelOpenToggle={() => setOpaqueOpen((open) => !open)}
                    onPlacementToggle={() =>
                      setPlacement((current) => (current === 'right' ? 'bottom' : 'right'))
                    }
                  />
                }
                opaque={<StoryOpaquePaneBody />}
                opaqueOpen={opaqueOpen}
                placement={placement}
                opaqueWidthPx={opaqueWidthPx}
                opaqueHeightPx={opaqueHeightPx}
                onOpaqueWidthChange={setOpaqueWidthPx}
                onOpaqueHeightChange={setOpaqueHeightPx}
              />
            ) : undefined
          }
        />
      </StageStoryStage>
    );
  },
} satisfies Story;
