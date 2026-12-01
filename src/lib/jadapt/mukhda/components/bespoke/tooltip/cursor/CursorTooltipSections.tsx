import type { ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { CursorTooltipShell } from './CursorTooltipShell';
import { cursorTooltipCompactStackClassName } from './cursorTooltipStyles';
import { CursorTooltipTitle } from './CursorTooltipTitle';

export type CursorTooltipSection = {
  key: string;
  content: ReactNode;
};

type CursorTooltipSectionsProps = {
  /**
   * Place-name (or other primary) card title via `CursorTooltipTitle`.
   * Stacks in the same inset as readouts — not a separate band. Omit when
   * the card is only readouts. Stage callouts own heavier place chrome.
   */
  title?: string;
  sections?: readonly CursorTooltipSection[];
  className?: string;
};

/**
 * Optional title plus stacked readout sections.
 * Same compact inset / gap as chart `ChartTooltip`. Empty title and
 * sections → null.
 */
export function CursorTooltipSections({
  title,
  sections = [],
  className,
}: CursorTooltipSectionsProps) {
  const hasTitle = Boolean(title);
  if (!hasTitle && sections.length === 0) {
    return null;
  }

  return (
    <CursorTooltipShell className={cn(cursorTooltipCompactStackClassName, className)}>
      {hasTitle ? <CursorTooltipTitle>{title}</CursorTooltipTitle> : null}
      {sections.map((section) => (
        <div key={section.key} className="min-w-0">
          {section.content}
        </div>
      ))}
    </CursorTooltipShell>
  );
}
