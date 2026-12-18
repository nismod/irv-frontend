import { PanelLeftClose } from 'lucide-react';
import { type ReactNode } from 'react';

import { ControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/controls/ControlButton';
import { ScrollArea } from '@/lib/mukhda/components/shadcn/scroll-area';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/lib/mukhda/components/shadcn/sheet';
import { TooltipProvider } from '@/lib/mukhda/components/shadcn/tooltip';

/**
 * Scrim strip to the right of the panel — sized to one `ControlButton` (`size-9`
 * / `w-9`) so the panel-close control sits in the blur band, not in the sheet.
 */
const STAGE_DRAWER_SHEET_GUTTER = '2.25rem';

type StageDrawerSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Drawer body for the active overlay drawer. */
  drawer: ReactNode;
};

/**
 * Full-height sheet for narrow viewports, holding the active drawer.
 * Panel-close sits in the right scrim gutter (control-panel idiom); tapping the
 * blurred strip still dismisses. Switching drawers is left to the site nav.
 */
export function StageDrawerSheet({ open, onOpenChange, drawer }: StageDrawerSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="h-full max-w-none gap-0 overflow-visible bg-(--muk-stage-drawer-surface-bg) p-0 text-foreground data-[side=left]:sm:max-w-none"
        style={{
          width: `calc(100% - ${STAGE_DRAWER_SHEET_GUTTER})`,
        }}
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Sidebar</SheetTitle>
          <SheetDescription>Drawer controls for the current section.</SheetDescription>
        </SheetHeader>

        {/*
          Flush top-right in the scrim gutter (panel `left-full`).
          absolute survives sheet translate containing blocks (unlike `fixed`).
        */}
        <div className="absolute top-0 left-full z-10" style={{ width: STAGE_DRAWER_SHEET_GUTTER }}>
          <TooltipProvider>
            <ControlButton
              ariaLabel="Close sidebar"
              onClick={() => {
                onOpenChange(false);
              }}
            >
              <PanelLeftClose />
            </ControlButton>
          </TooltipProvider>
        </div>

        <ScrollArea className="min-h-0 flex-1">{drawer}</ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
