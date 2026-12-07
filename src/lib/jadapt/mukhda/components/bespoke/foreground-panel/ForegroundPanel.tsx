import type { ReactNode } from 'react';

import {
  foregroundPanelInsetClassName,
  foregroundPanelInsetStyle,
} from '@/lib/mukhda/components/bespoke/foreground-panel/foregroundPanelStyles';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type ForegroundPanelProps = {
  children?: ReactNode;
  'aria-label'?: string;
  /**
   * Extra layout classes on the inset root (e.g. National profile
   * scoreboard hook). Merged after the inset token class.
   */
  className?: string;
};

/**
 * Subtle square foreground content frame — inset tint and padding for primary UI
 * regions. Override via ancestor `--muk-foreground-panel-*` client tokens.
 * No overflow — an ancestor pane or drawer is the scroller.
 */
export function ForegroundPanel({
  children,
  'aria-label': ariaLabel,
  className,
}: ForegroundPanelProps) {
  if (children == null) {
    return null;
  }

  return (
    <div
      className={cn(foregroundPanelInsetClassName, className)}
      style={foregroundPanelInsetStyle}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
}
