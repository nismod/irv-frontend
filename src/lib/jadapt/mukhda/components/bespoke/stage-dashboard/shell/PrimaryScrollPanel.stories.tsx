import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';

import { StagePresentationLanding } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StagePresentationLanding';
import {
  stageStoryBodyClassName,
  stageStoryDecorator,
  stageStoryParameters,
  StageStoryStage,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';

import { PrimaryScrollPanel } from './PrimaryScrollPanel';

/** Story host fill — scroll destinations paint their own page surface. */
const scrollPanelStorySurfaceStyle = {
  ['--muk-stage-scroll-panel-bg' as string]: 'var(--background)',
} as CSSProperties;

const meta = {
  component: PrimaryScrollPanel,
  title: 'components/bespoke/stage-dashboard/shell/PrimaryScrollPanel',
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
  args: {
    children: null,
  },
  render: () => (
    <StageStoryStage variant="plain">
      <div className={stageStoryBodyClassName} style={scrollPanelStorySurfaceStyle}>
        <div className="hidden w-(--muk-stage-rail-width) shrink-0 border-r border-border bg-(--muk-stage-rail-surface-bg) md:block" />
        <PrimaryScrollPanel>
          <StagePresentationLanding />
        </PrimaryScrollPanel>
      </div>
    </StageStoryStage>
  ),
} satisfies Meta<typeof PrimaryScrollPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;
