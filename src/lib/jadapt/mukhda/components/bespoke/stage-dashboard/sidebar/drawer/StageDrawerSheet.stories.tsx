import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { storyDrawerCopy } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryRailConfig';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { Button } from '@/lib/mukhda/components/shadcn/button';

import { StageDrawerSheet } from './StageDrawerSheet';

function SheetHost() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <Button type="button" variant="outline" onClick={() => setOpen(true)}>
        Open sidebar
      </Button>
      <StageDrawerSheet
        open={open}
        onOpenChange={setOpen}
        drawer={
          <TypeText as="p" step="body" className="p-(--muk-padding-compact)">
            {storyDrawerCopy.layers.title}
          </TypeText>
        }
      />
    </>
  );
}

type StageDrawerSheetStoryArgs = Record<string, never>;

const meta = {
  component: StageDrawerSheet,
  title: 'components/bespoke/stage-dashboard/sidebar/drawer/StageDrawerSheet',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Omit<Meta<StageDrawerSheetStoryArgs>, 'component'> & {
  component: typeof StageDrawerSheet;
};

export default meta;
type Story = StoryObj<Meta<StageDrawerSheetStoryArgs>>;

/** Sheet open on an overlay drawer. */
export const Open = {
  render: () => <SheetHost />,
} satisfies Story;
