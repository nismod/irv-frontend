import type { ReactNode } from 'react';

import { ScrollArea } from '@/lib/mukhda/components/shadcn/scroll-area';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type PrimaryScrollPanelProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Scroll primary surface for stage scroll-presentation (e.g. national overview).
 * Mount beside a rail-only Sidebar in a flex row — not for stage bleed or drawer
 * panel chrome. Uses `ScrollArea` because this is height-locked stage chrome, not
 * a site/document page (those use native window scroll). Children own padding
 * and page fill. Viewport fill is `--muk-stage-scroll-panel-bg` (default
 * transparent); remap on an ancestor when a story or product host needs a shell colour.
 */
export function PrimaryScrollPanel({ children, className }: PrimaryScrollPanelProps) {
  return (
    <ScrollArea className={cn('min-h-0 flex-1 bg-(--muk-stage-scroll-panel-bg)', className)}>
      {children}
    </ScrollArea>
  );
}
