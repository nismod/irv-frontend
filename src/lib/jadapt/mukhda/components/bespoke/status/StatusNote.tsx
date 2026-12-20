import type { ReactNode } from 'react';

import { Alert, AlertDescription } from '@/lib/mukhda/components/shadcn/alert';
import { Spinner } from '@/lib/mukhda/components/shadcn/spinner';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type StatusNoteProps = {
  /** A round Lucide icon, such as `CircleSlash` for empty or `CircleAlert` for unavailable. */
  icon: ReactNode;
  /** Short label. Keep it to a few words with no full stop. */
  children: ReactNode;
  /**
   * `note` for a settled state such as an empty list. `status` for a wait or
   * a failed load, so a note that swaps between them stays one polite live
   * region.
   */
  role?: 'note' | 'status';
  className?: string;
};

/**
 * Short status in a reading pane: loading, empty, or unavailable.
 * The plain alert with the circle mark, so every state shares one type size
 * and one icon alignment. Fit-width: the placement positions it. Use
 * `DescriptionList` `status` or `TableStatusRow` to keep the pane still.
 * Compact map headers use `BusySpinner` and `UnavailableStatus` instead.
 */
export function StatusNote({ icon, children, role = 'note', className }: StatusNoteProps) {
  return (
    <Alert variant="plain" mark="circle" role={role} className={cn('w-fit', className)}>
      {icon}
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
}

type LoadingNoteProps = {
  label?: string;
  className?: string;
};

/**
 * The wait state of `StatusNote`: a spinner and a short label.
 * The note is the live region, so the spinner is decorative, as in
 * `BusySpinner`.
 */
export function LoadingNote({ label = 'Loading', className }: LoadingNoteProps) {
  return (
    <StatusNote
      role="status"
      className={className}
      icon={<Spinner role="presentation" aria-hidden aria-label={undefined} />}
    >
      {label}
    </StatusNote>
  );
}
