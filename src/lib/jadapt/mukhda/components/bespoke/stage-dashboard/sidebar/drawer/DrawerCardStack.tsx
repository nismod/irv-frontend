import type { ReactNode } from 'react';

import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

type DrawerCardStackProps = {
  children?: ReactNode;
};

/** Vertical stack of cards in a drawer. Tighter than the gap between sections. */
export function DrawerCardStack({ children }: DrawerCardStackProps) {
  if (!hasRenderableContent(children)) {
    return null;
  }

  return (
    <div
      className="flex flex-col [overflow-anchor:none]"
      style={{ gap: 'var(--muk-drawer-card-stack-gap)' }}
    >
      {children}
    </div>
  );
}
