import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';

import {
  stageStoryDecorator,
  stageStoryParameters,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import {
  StageFitBoundsControl,
  type StageFitBoundsTarget,
} from '@/lib/pawehe/controls/StageFitBoundsControl';
import { PaweheStageStoryHost } from '@/lib/pawehe/stage/storybook/PaweheStageStoryHost';

const AWARE_SCOPE = 'pawehe-stage-fit-bounds-aware';
const AGNOSTIC_SCOPE = 'pawehe-stage-fit-bounds-agnostic';

/** Great Britain, [west, south, east, north] — story geography only. */
const BRITAIN_BOUNDS: [number, number, number, number] = [-8.65, 49.8, 1.77, 60.86];

const STORY_FIT_BOUNDS: StageFitBoundsTarget = {
  bounds: BRITAIN_BOUNDS,
  maxZoom: 12,
  minZoom: 5,
};

const meta = {
  component: StageFitBoundsControl as ComponentType,
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
} satisfies Meta<ComponentType>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Persistent hole padding — fit uses `map-surface`. Pan away, then Fit. */
export const LayoutAware = {
  render: () => (
    <PaweheStageStoryHost
      scope={AWARE_SCOPE}
      initialDrawerOpen
      initialBounds={BRITAIN_BOUNDS}
      fitBounds={STORY_FIT_BOUNDS}
    />
  ),
} satisfies Story;

/** Map padding zero — fit uses `visible-viewport` plus the measured hole. */
export const LayoutAgnostic = {
  render: () => (
    <PaweheStageStoryHost
      scope={AGNOSTIC_SCOPE}
      initialDrawerOpen={false}
      cameraLayout="layout-agnostic"
      initialBounds={BRITAIN_BOUNDS}
      fitBounds={STORY_FIT_BOUNDS}
    />
  ),
} satisfies Story;
