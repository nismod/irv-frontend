import type { Meta, StoryObj } from '@storybook/react-vite';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { detailCalloutPanelClassName } from './detailCalloutStyles';
import { StageCalloutShell } from './StageCalloutShell';

const meta = {
  component: StageCalloutShell,
  title:
    'components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/StageCalloutShell',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof StageCalloutShell>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Bypass the prebaked card — any children, width and pointer-events only. */
export const Bypass = {
  render: () => (
    <StageCalloutShell interactive>
      <div className={detailCalloutPanelClassName('p-(--muk-stage-callout-padding)')}>
        <TypeText as="p" step="body">
          Custom panel
        </TypeText>
      </div>
    </StageCalloutShell>
  ),
} as unknown as Story;
