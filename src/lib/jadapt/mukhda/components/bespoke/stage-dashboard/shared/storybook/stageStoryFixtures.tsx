import type { ReactNode } from 'react';

import {
  STAGE_STORY_HEIGHT,
  StageStoryStage,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StageStoryStage';

/**
 * Shared stage-dashboard Storybook fixtures — not public mukhda API.
 * NavRail.stories: ad-hoc useState (rail selection only).
 * Sidebar / StageDashboard: useDrawerRailSelection from interaction/.
 * WithControlPanel: hook slice → StoryControlPanel (full control stack).
 */
/** Shared parameters for mukhda stage-dashboard geometry stories. */
export const stageStoryParameters = {
  layout: 'fullscreen' as const,
  docs: {
    story: {
      inline: false,
      iframeHeight: 720,
      height: STAGE_STORY_HEIGHT,
    },
  },
};

/** Explicit frame height — docs iframes do not resolve h-full on the story root. */
export const stageStoryFrameStyle = {
  height: STAGE_STORY_HEIGHT,
  minHeight: STAGE_STORY_HEIGHT,
} as const;

/** Absolute inset for stage body content inside StageStoryStage. */
export const stageStoryBodyClassName = 'absolute inset-0 flex min-h-0';

export { StageStoryStage, STAGE_STORY_HEIGHT as stageStoryStageHeight };

export function stageStoryDecorator(Story: () => ReactNode) {
  return (
    <div className="size-full min-h-0 overflow-hidden">
      <Story />
    </div>
  );
}
