import {
  storyDrawerCopy,
  type StoryDrawer,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryRailConfig';
import { DrawerHeader } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerHeader';
import { DrawerPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerPanel';
import { DrawerSection } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerSection';
import { DrawerSectionSeparator } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/DrawerSectionSeparator';

/** Mock drawer panel content for stage-dashboard integration stories. */
export function StageStoryDrawerSlot({ activeDrawer }: { activeDrawer: StoryDrawer }) {
  const copy = storyDrawerCopy[activeDrawer];

  return (
    <>
      <DrawerHeader title={copy.title} description={copy.description} />
      <DrawerPanel>
        <DrawerSection
          title="Panel section"
          description={`Drawer content for ${copy.title.toLowerCase()}.`}
        />
        <DrawerSectionSeparator />
        <DrawerSection
          title="Another section"
          description="Section stack with separator — column fill behind DrawerPanel."
        />
      </DrawerPanel>
    </>
  );
}
