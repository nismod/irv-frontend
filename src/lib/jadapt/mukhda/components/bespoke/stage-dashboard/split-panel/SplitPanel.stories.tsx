import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ReactNode } from 'react';

import { useDrawerRailSelection } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/useDrawerRailSelection';
import { StoryControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/controlsStoryFixtures';
import {
  StoryOpaquePaneBody,
  storySplitPanelSlots,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/splitPanelStoryFixtures';
import {
  stageStoryBodyClassName,
  stageStoryDecorator,
  stageStoryParameters,
  StageStoryStage,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import { storyScrollDrawers } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryRailConfig';
import { OpaquePaneHeader } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/opaque/OpaquePaneHeader';
import {
  DEFAULT_OPAQUE_HEIGHT_PX,
  DEFAULT_OPAQUE_WIDTH_PX,
  type SplitPanelPlacement,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';

import { SplitPanel } from './SplitPanel';

type SplitPanelStoryArgs = {
  opaqueOpen: boolean;
  placement: SplitPanelPlacement;
  opaqueWidthPx: number;
  opaqueHeightPx: number;
};

function renderSplitPanel({
  opaqueOpen,
  placement,
  opaqueWidthPx,
  opaqueHeightPx,
  onOpaqueWidthChange,
  onOpaqueHeightChange,
  topLeft,
  opaqueHeader,
}: SplitPanelStoryArgs & {
  onOpaqueWidthChange?: (widthPx: number) => void;
  onOpaqueHeightChange?: (heightPx: number) => void;
  topLeft?: ReactNode;
  opaqueHeader?: ReactNode;
}) {
  return (
    <StageStoryStage variant="stage">
      <div className={stageStoryBodyClassName}>
        <div className="hidden w-(--muk-stage-sidebar-width) shrink-0 border-r border-border bg-(--muk-stage-drawer-surface-bg) md:block" />
        <SplitPanel
          className="pointer-events-auto min-h-0 flex-1"
          {...storySplitPanelSlots}
          topLeft={topLeft}
          opaque={<StoryOpaquePaneBody title={opaqueHeader ? null : undefined} />}
          opaqueHeader={opaqueHeader}
          opaqueOpen={opaqueOpen}
          placement={placement}
          opaqueWidthPx={opaqueWidthPx}
          opaqueHeightPx={opaqueHeightPx}
          onOpaqueWidthChange={onOpaqueWidthChange}
          onOpaqueHeightChange={onOpaqueHeightChange}
        />
      </div>
    </StageStoryStage>
  );
}

const meta = {
  component: SplitPanel,
  title: 'components/bespoke/stage-dashboard/split-panel/SplitPanel',
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  argTypes: {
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
    opaqueOpen: true,
    placement: 'right',
    opaqueWidthPx: DEFAULT_OPAQUE_WIDTH_PX,
    opaqueHeightPx: DEFAULT_OPAQUE_HEIGHT_PX,
  },
  render: (args: SplitPanelStoryArgs) => renderSplitPanel(args),
} satisfies Omit<Meta<SplitPanelStoryArgs>, 'component'> & {
  component: typeof SplitPanel;
};

export default meta;
type Story = StoryObj<Meta<SplitPanelStoryArgs>>;

export const Default = {} satisfies Story;

export const TransparentOnly = {
  args: {
    opaqueOpen: false,
  },
} satisfies Story;

export const WiderOpaquePane = {
  args: {
    opaqueOpen: true,
    opaqueWidthPx: 560,
  },
} satisfies Story;

/** Opaque pane along the bottom edge. */
export const Bottom = {
  args: {
    placement: 'bottom',
  },
} satisfies Story;

/** Header stays put while the opaque body scrolls. */
export const WithHeader = {
  render: (args: SplitPanelStoryArgs) =>
    renderSplitPanel({
      ...args,
      opaqueHeader: <OpaquePaneHeader title="Selected item" subtitle="Region" />,
    }),
} satisfies Story;

export const WithControlPanel = {
  render: (args: SplitPanelStoryArgs) =>
    renderSplitPanel({
      ...args,
      topLeft: (
        <StoryControlPanel activeDrawer="layers" drawerOpen onDrawerChange={() => undefined} />
      ),
    }),
} satisfies Story;

/** Pane buttons flip the edge and the drag handle writes the active size. */
function ControlledStory(args: SplitPanelStoryArgs) {
  const { activeDrawer, drawerOpen, onDrawerChange } = useDrawerRailSelection({
    initialDrawer: 'layers',
    scrollDrawers: storyScrollDrawers,
  });
  const [opaqueOpen, setOpaqueOpen] = useState(args.opaqueOpen);
  const [placement, setPlacement] = useState(args.placement);
  const [opaqueWidthPx, setOpaqueWidthPx] = useState(args.opaqueWidthPx);
  const [opaqueHeightPx, setOpaqueHeightPx] = useState(args.opaqueHeightPx);

  return renderSplitPanel({
    ...args,
    opaqueOpen,
    placement,
    opaqueWidthPx,
    opaqueHeightPx,
    onOpaqueWidthChange: setOpaqueWidthPx,
    onOpaqueHeightChange: setOpaqueHeightPx,
    topLeft: (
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
    ),
  });
}

export const Controlled = {
  render: (args: SplitPanelStoryArgs) => <ControlledStory {...args} />,
} satisfies Story;
