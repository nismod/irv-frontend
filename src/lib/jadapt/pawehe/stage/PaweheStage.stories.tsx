import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import {
  stageStoryDecorator,
  stageStoryParameters,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import { PaweheStage } from '@/lib/pawehe/stage/PaweheStage';
import { PaweheStageStoryHost } from '@/lib/pawehe/stage/storybook/PaweheStageStoryHost';

const AWARE_SCOPE = 'pawehe-stage-aware';
const AGNOSTIC_SCOPE = 'pawehe-stage-agnostic';
const ATTRIBUTION_SCOPE = 'pawehe-stage-attribution';

const STORY_ADDITIONAL_ATTRIBUTIONS = [
  { label: 'Example source', url: 'https://example.com' },
] as const;

type StoryArgs = {
  initialDrawerOpen: boolean;
};

/** Great Britain, [west, south, east, north]. */
const BRITAIN_BOUNDS = [-8.65, 49.8, 1.77, 60.86] as const;

const meta = {
  // Cast: controls are demo-only; autodocs reads PaweheStage JSDoc.
  component: PaweheStage as ComponentType<StoryArgs>,
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  args: {
    initialDrawerOpen: true,
  },
  argTypes: {
    initialDrawerOpen: { control: 'boolean' },
  },
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hole-fit + live padding. Drawer and pane motion keep geography in the hole; search uses `map-surface`. */
export const LayoutAware = {
  render: (args) => (
    <PaweheStageStoryHost
      scope={AWARE_SCOPE}
      initialDrawerOpen={args.initialDrawerOpen}
      initialBounds={BRITAIN_BOUNDS}
    />
  ),
} satisfies Story;

/** Padding 0. Drawer toggle must not shift the map. Place search lands in the hole. */
export const LayoutAgnostic = {
  args: { initialDrawerOpen: false },
  render: (args) => (
    <PaweheStageStoryHost
      scope={AGNOSTIC_SCOPE}
      initialDrawerOpen={args.initialDrawerOpen}
      cameraLayout="layout-agnostic"
    />
  ),
} satisfies Story;

/** Basemap credits plus a caller source appended after them. */
export const WithAdditionalAttributions = {
  render: (args) => (
    <PaweheStageStoryHost
      scope={ATTRIBUTION_SCOPE}
      initialDrawerOpen={args.initialDrawerOpen}
      additionalAttributions={STORY_ADDITIONAL_ATTRIBUTIONS}
    />
  ),
} satisfies Story;
