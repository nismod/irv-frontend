import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area';
import * as React from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Overlay scrollbar for a height-bounded chrome region.
 * Use for: stage drawers/panes/overview (`PrimaryScrollPanel`), docs sticky
 * side catalogue and on-this-page outline, map side panels.
 * Do not wrap full-page / document scroll — site page bodies stay native.
 * The root must fill that region (`h-full` or `flex-1 min-h-0`); padding and
 * wells go inside the viewport. Do not nest another overflow inside it.
 * Menus, comboboxes, and light wells may use native overflow instead.
 * Mukhda: scrollbar sits above sticky viewport chrome so bars stay usable.
 */
function ScrollArea({ className, children, ...props }: ScrollAreaPrimitive.Root.Props) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn('relative', className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

/**
 * Track + thumb for one axis.
 * Mukhda: `z-20` keeps the overlay thumb above sticky `z-10` content (e.g. overview nav).
 */
function ScrollBar({
  className,
  orientation = 'vertical',
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        'z-20 flex touch-none p-px transition-colors select-none data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-l data-vertical:border-l-transparent',
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-border"
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { ScrollArea, ScrollBar };
