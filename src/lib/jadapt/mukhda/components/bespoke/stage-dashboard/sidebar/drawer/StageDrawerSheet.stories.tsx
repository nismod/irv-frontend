import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import {
  storyDrawerCopy,
  storyPinnedRailItems,
  storyRailGroups,
  storyScrollDrawers,
  type StoryDrawer,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryRailConfig';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { Button } from '@/lib/mukhda/components/shadcn/button';

import { StageDrawerSheet } from './StageDrawerSheet';

function SheetHost({ initialDrawer }: { initialDrawer: StoryDrawer }) {
  const [open, setOpen] = useState(true);
  const [drawer, setDrawer] = useState<StoryDrawer>(initialDrawer);
  const scroll = storyScrollDrawers.has(drawer);

  return (
    <>
      <Button type="button" variant="outline" onClick={() => setOpen(true)}>
        Open sidebar
      </Button>
      <StageDrawerSheet
        open={open}
        onOpenChange={setOpen}
        groups={storyRailGroups}
        pinnedItems={storyPinnedRailItems}
        activeDrawer={drawer}
        onDrawerChange={(value) => setDrawer(value as StoryDrawer)}
        drawer={
          scroll ? undefined : (
            <TypeText as="p" step="body" className="p-(--muk-padding-compact)">
              {storyDrawerCopy[drawer].title}
            </TypeText>
          )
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

/** Sheet open on an overlay destination, with a drawer body. */
export const Open = {
  render: () => <SheetHost initialDrawer="layers" />,
} satisfies Story;

/** Scroll destination has no panel — the sheet lists the other rail destinations. */
export const NoPanel = {
  render: () => <SheetHost initialDrawer="overview" />,
} satisfies Story;
