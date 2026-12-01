import type { ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type StageCalloutShellProps = {
  children: ReactNode;
  /** When true, shell receives pointer-events-auto for interactive callout content. */
  interactive?: boolean;
  /** Override default content-sized shell. */
  widthClassName?: string;
  className?: string;
};

/**
 * Width and pointer-events shell for an anchored stage callout (typically top-right).
 * Bypass the prebaked card — pass any children. Use `DetailCallout` when you want
 * the title, close, and body chrome.
 */
export function StageCalloutShell({
  children,
  interactive = false,
  widthClassName = 'min-w-48 max-w-64 w-max',
  className,
}: StageCalloutShellProps) {
  return (
    <div
      className={cn(
        widthClassName,
        interactive ? 'pointer-events-auto' : 'pointer-events-none',
        className,
      )}
    >
      {children}
    </div>
  );
}
