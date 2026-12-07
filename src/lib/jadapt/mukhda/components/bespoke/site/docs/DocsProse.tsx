import type { ReactNode } from 'react';

import {
  docsProseMaxWidthClassName,
  docsProsePadClassName,
} from '@/lib/mukhda/components/bespoke/site/docs/docsReadingPad';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Reading column inside `DocsShell`. Caps line length at the technical-docs
 * measure and owns responsive reading pad. Lives in the reading row’s main
 * track; `mx-auto` centers it beside the always-reserved OTP slot at xl.
 * Outline is an optional sibling in that slot, not nested here.
 * Pair with `DocsShell` + `DocsNav` + optional `DocsOutline` and `SiteFooter`.
 */
export function DocsProse({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        'mx-auto flex w-full min-w-0 flex-col',
        docsProseMaxWidthClassName,
        docsProsePadClassName,
      )}
    >
      {children}
    </div>
  );
}
