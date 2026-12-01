import type { ReactNode } from 'react';

import { CursorTooltipShell } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipShell';
import { cursorTooltipCompactStackClassName } from '@/lib/mukhda/components/bespoke/tooltip/cursor/cursorTooltipStyles';

type ChartTooltipProps = {
  children: ReactNode;
};

/**
 * Compact stacked chart hover card.
 * Same inset / gap as map `CursorTooltipSections`.
 * Shell caps width (`max-w-64`) so Mix rows like `1.18M people (48.9%)` stay
 * on one line when possible; longer titles wrap.
 */
export function ChartTooltip({ children }: ChartTooltipProps) {
  return (
    <CursorTooltipShell className={cursorTooltipCompactStackClassName}>
      {children}
    </CursorTooltipShell>
  );
}
