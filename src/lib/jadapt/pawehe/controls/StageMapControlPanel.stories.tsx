import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import {
  stageStoryDecorator,
  stageStoryParameters,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import { StageMapControlPanel } from '@/lib/pawehe/controls/StageMapControlPanel';
import { PaweheStageStoryHost } from '@/lib/pawehe/stage/storybook/PaweheStageStoryHost';

const STORY_SCOPE = 'pawehe-stage-map-control-panel';

/** Canvas mounts full `PaweheStageStoryHost` so control joins have a live map session. */
const meta = {
  component: StageMapControlPanel as ComponentType,
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  render: () => <PaweheStageStoryHost scope={STORY_SCOPE} />,
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

/** No opaque pane — the default stack omits pane show/hide and edge. */
export const WithoutOpaquePane = {
  render: () => <PaweheStageStoryHost scope={STORY_SCOPE} hasOpaquePane={false} />,
} satisfies Story;
