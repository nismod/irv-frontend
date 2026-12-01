import type { ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { cursorTooltipShellClassName } from './cursorTooltipStyles';

type CursorTooltipShellProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Compact floating card shell for cursor-positioned tooltips.
 * `w-fit max-w-64` — grows with content, caps width (text wraps inside the cap).
 * Inherits pointer-events-none from CursorTooltip — do not add interactivity here.
 */
export function CursorTooltipShell({ children, className }: CursorTooltipShellProps) {
  return (
    <div className={cn(cursorTooltipShellClassName(), 'w-fit max-w-64 min-w-0', className)}>
      {children}
    </div>
  );
}
