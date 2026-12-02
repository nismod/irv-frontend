import type { ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type LinkRowProps = {
  children: ReactNode;
  /** Merged onto the row (e.g. wider `gap-x` for reading-density links). */
  className?: string;
};

/** Horizontal wrap row for grouped text links beneath supporting copy. */
export function LinkRow({ children, className }: LinkRowProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-start gap-x-(--muk-link-row-gap-x) gap-y-(--muk-link-row-gap-y) pt-(--muk-link-row-padding-top)',
        className,
      )}
    >
      {children}
    </div>
  );
}
