import type { ReactNode } from 'react';

import { StageBleed } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StageBleed';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

export const STAGE_STORY_HEIGHT = '720px';

type StageStoryStageProps = {
  /**
   * stage = diagonal bleed behind overlay chrome (Sidebar overlay stories).
   * plain = neutral body; scroll content uses ScrollPanelBleed in the slot.
   */
  variant?: 'stage' | 'plain';
  children?: ReactNode;
};

/**
 * Contained stage-dashboard frame for Storybook: site header + body region.
 * Avoids production fixed / 100vh layout.
 */
export function StageStoryStage({ variant = 'stage', children }: StageStoryStageProps) {
  return (
    <div
      className="flex flex-col overflow-hidden bg-background text-foreground"
      style={{ height: STAGE_STORY_HEIGHT, minHeight: STAGE_STORY_HEIGHT }}
    >
      <header className="flex h-(--muk-header-height) shrink-0 items-center border-b border-border px-(--muk-padding-comfortable)">
        <TypeText step="body" emphasis="muted">
          Site header
        </TypeText>
      </header>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {variant === 'stage' ? <StageBleed className="absolute inset-0" /> : null}
        {children}
      </div>
    </div>
  );
}
