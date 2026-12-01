import type { Meta, StoryObj } from '@storybook/react-vite';

import { useDrawerRailSelection } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/useDrawerRailSelection';
import { StoryControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/controlsStoryFixtures';
import {
  storyAttributionEntries,
  storyDetailCalloutTitle,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/slotFrameStoryFixtures';
import { storySplitPanelSlots } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/splitPanelStoryFixtures';
import {
  stageStoryBodyClassName,
  stageStoryDecorator,
  stageStoryParameters,
  StageStoryStage,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import { storyScrollDrawers } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryRailConfig';
import { AttributionOverlay } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/attribution/AttributionOverlay';
import { DetailCallout } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/DetailCallout';
import { DetailCalloutMetrics } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/detailCalloutBodies';

import { SlotFrame } from './SlotFrame';

const meta = {
  component: SlotFrame,
  title: 'components/bespoke/stage-dashboard/split-panel/transparent/SlotFrame',
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  render: () => (
    <StageStoryStage variant="stage">
      <div className={stageStoryBodyClassName}>
        <SlotFrame {...storySplitPanelSlots} />
      </div>
    </StageStoryStage>
  ),
} satisfies Omit<Meta<Record<string, never>>, 'component'> & {
  component: typeof SlotFrame;
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const WithControlPanel = {
  render: () => (
    <StageStoryStage variant="stage">
      <div className={stageStoryBodyClassName}>
        <SlotFrame
          {...storySplitPanelSlots}
          topLeft={
            <StoryControlPanel activeDrawer="layers" drawerOpen onDrawerChange={() => undefined} />
          }
        />
      </div>
    </StageStoryStage>
  ),
} satisfies Story;

function ControlledStory() {
  const { activeDrawer, drawerOpen, onDrawerChange } = useDrawerRailSelection({
    initialDrawer: 'layers',
    scrollDrawers: storyScrollDrawers,
  });

  return (
    <StageStoryStage variant="stage">
      <div className={stageStoryBodyClassName}>
        <SlotFrame
          {...storySplitPanelSlots}
          topLeft={
            <StoryControlPanel
              activeDrawer={activeDrawer}
              drawerOpen={drawerOpen}
              onDrawerChange={onDrawerChange}
            />
          }
        />
      </div>
    </StageStoryStage>
  );
}

export const Controlled = {
  render: () => <ControlledStory />,
} satisfies Story;

export const WithSlotContent = {
  render: () => (
    <StageStoryStage variant="stage">
      <div className={stageStoryBodyClassName}>
        <SlotFrame
          topLeft={storySplitPanelSlots.topLeft}
          topRight={
            <DetailCallout
              title={storyDetailCalloutTitle.title}
              subtitle={storyDetailCalloutTitle.subtitle}
            >
              <DetailCalloutMetrics rows={[{ value: '128', label: 'Primary metric' }]} />
            </DetailCallout>
          }
          bottomLeft={<AttributionOverlay entries={storyAttributionEntries} />}
          bottomRight={storySplitPanelSlots.bottomRight}
        />
      </div>
    </StageStoryStage>
  ),
} satisfies Story;
