import type { ComponentProps } from 'react';

import { Spinner } from '@/lib/mukhda/components/shadcn/spinner';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type BusySpinnerProps = ComponentProps<typeof Spinner>;

/**
 * Compact loading mark for chrome headers.
 * Fixed size — pass `className` only to extend. Decorative: parent sets
 * `aria-busy` on the header; this mark is hidden from the accessibility tree.
 */
export function BusySpinner({ className, ...props }: BusySpinnerProps) {
  return (
    <Spinner
      {...props}
      role="presentation"
      aria-hidden
      aria-label={undefined}
      className={cn('size-3.5', className)}
    />
  );
}
