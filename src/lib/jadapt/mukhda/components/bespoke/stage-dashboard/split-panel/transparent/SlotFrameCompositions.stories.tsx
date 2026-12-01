import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import {
  storyAttributionEntries,
  storyDetailCalloutTitle,
  storyTooltipSections,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/slotFrameStoryFixtures';
import {
  stageStoryBodyClassName,
  stageStoryDecorator,
  stageStoryParameters,
  StageStoryStage,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import { AttributionOverlay } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/attribution/AttributionOverlay';
import { DetailCallout } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/DetailCallout';
import { DetailCalloutMetrics } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/detailCalloutBodies';
import { SlotFrame } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/SlotFrame';
import { CursorTooltip } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltip';
import { CursorTooltipSections } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipSections';

/** Callout, attribution, and cursor tooltip anchored on one stage. */
const meta = {
  title: 'components/bespoke/stage-dashboard/split-panel/transparent/SlotFrameCompositions',
  tags: ['autodocs'],
  parameters: stageStoryParameters,
  decorators: [stageStoryDecorator],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function CursorTooltipStageDemo() {
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null);

  return (
    <div
      className="relative h-full w-full"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPosition({
          left: event.clientX - rect.left,
          top: event.clientY - rect.top,
        });
      }}
      onMouseLeave={() => setPosition(null)}
    >
      <CursorTooltip position={position}>
        <CursorTooltipSections sections={storyTooltipSections()} />
      </CursorTooltip>
    </div>
  );
}

/** Move the pointer over the stage to show the cursor tooltip. */
export const SlotAnchors: Story = {
  name: 'Callout + attribution + cursor tooltip',
  render: () => (
    <StageStoryStage variant="stage">
      <div className={stageStoryBodyClassName}>
        <CursorTooltipStageDemo />
        <SlotFrame
          topRight={
            <DetailCallout
              title={storyDetailCalloutTitle.title}
              subtitle={storyDetailCalloutTitle.subtitle}
            >
              <DetailCalloutMetrics rows={[{ value: '128', label: 'Primary metric' }]} />
            </DetailCallout>
          }
          bottomLeft={<AttributionOverlay entries={storyAttributionEntries} />}
        />
      </div>
    </StageStoryStage>
  ),
};
