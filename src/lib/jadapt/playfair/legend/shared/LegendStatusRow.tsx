import type { ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

export type LegendStatusRowProps = {
  /** Status body — muted loading, empty, or unavailable copy. */
  children: ReactNode;
  /** Optional leading mark (e.g. alert icon on error). */
  leading?: ReactNode;
  className?: string;
};

/**
 * Reserved encoding-slot body for loading / empty / unavailable.
 * Matches continuous legend height (bar + labels) so card `detail` stays pinned.
 */
export function LegendStatusRow({ children, leading, className }: LegendStatusRowProps) {
  return (
    <div className={cn('flex h-10 w-full items-center gap-2', className)}>
      {leading}
      {children}
    </div>
  );
}
