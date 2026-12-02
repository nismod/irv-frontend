import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import {
  stageStoryDecorator,
  stageStoryParameters,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import { ControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlPanel';
import { StageZoomInControl, StageZoomOutControl } from '@/lib/pawehe/controls/StageZoomControls';
import { PaweheStageStoryHost } from '@/lib/pawehe/stage/storybook/PaweheStageStoryHost';
import { usePaweheStoryMapRef } from '@/lib/pawehe/stage/storybook/paweheStoryMapRef';

const STORY_SCOPE = 'pawehe-stage-zoom-controls';

function StoryZoomControls() {
  const mapRef = usePaweheStoryMapRef();
  return (
    <ControlPanel>
      <StageZoomInControl mapRef={mapRef} />
      <StageZoomOutControl mapRef={mapRef} />
    </ControlPanel>
  );
}

function ZoomControlsOnStage() {
  return <PaweheStageStoryHost scope={STORY_SCOPE} topLeft={<StoryZoomControls />} />;
}

const meta = {
  component: StageZoomInControl as ComponentType,
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  render: () => <ZoomControlsOnStage />,
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Both zoom steps on the stage. Each move uses `framing: "map-surface"`. */
export const Default = {} satisfies Story;
