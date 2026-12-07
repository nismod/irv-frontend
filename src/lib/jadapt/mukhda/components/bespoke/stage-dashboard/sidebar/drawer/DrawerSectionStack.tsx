import type { ReactNode } from 'react';

import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

type DrawerSectionStackProps = {
  children?: ReactNode;
};

/** Vertical stack for DrawerSection blocks and DrawerSectionSeparator inside a panel or tab body. */
export function DrawerSectionStack({ children }: DrawerSectionStackProps) {
  if (!hasRenderableContent(children)) {
    return null;
  }

  return (
    <div
      className="flex flex-col [overflow-anchor:none]"
      style={{ gap: 'var(--muk-drawer-panel-stack-gap)' }}
    >
      {children}
    </div>
  );
}
