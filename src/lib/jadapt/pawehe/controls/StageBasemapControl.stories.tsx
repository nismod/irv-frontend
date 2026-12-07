import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import {
  stageStoryDecorator,
  stageStoryParameters,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import { ControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlPanel';
import { StageBasemapControl } from '@/lib/pawehe/controls/StageBasemapControl';
import { PaweheStageStoryHost } from '@/lib/pawehe/stage/storybook/PaweheStageStoryHost';

const STORY_SCOPE = 'pawehe-stage-basemap-control';

function BasemapOnStage({ defaultOpen }: { defaultOpen?: boolean }) {
  return (
    <PaweheStageStoryHost
      scope={STORY_SCOPE}
      topLeft={
        <ControlPanel>
          <StageBasemapControl scope={STORY_SCOPE} defaultOpen={defaultOpen} />
        </ControlPanel>
      }
    />
  );
}

const meta = {
  component: StageBasemapControl as ComponentType,
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  render: () => <BasemapOnStage />,
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

/** Popover starts open — Storybook snapshot only. */
export const Open = {
  render: () => <BasemapOnStage defaultOpen />,
} satisfies Story;
