import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import {
  stageStoryDecorator,
  stageStoryParameters,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import { ControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlPanel';
import { StagePlaceSearchControl } from '@/lib/pawehe/controls/StagePlaceSearchControl';
import { PaweheStageStoryHost } from '@/lib/pawehe/stage/storybook/PaweheStageStoryHost';
import { usePaweheStoryMapRef } from '@/lib/pawehe/stage/storybook/paweheStoryMapRef';

const STORY_SCOPE = 'pawehe-stage-place-search-control';

function StoryPlaceSearchControl() {
  const mapRef = usePaweheStoryMapRef();
  return (
    <ControlPanel>
      <StagePlaceSearchControl mapRef={mapRef} framing="map-surface" />
    </ControlPanel>
  );
}

function PlaceSearchOnStage() {
  return <PaweheStageStoryHost scope={STORY_SCOPE} topLeft={<StoryPlaceSearchControl />} />;
}

const meta = {
  component: StagePlaceSearchControl as ComponentType,
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  render: () => <PlaceSearchOnStage />,
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;
