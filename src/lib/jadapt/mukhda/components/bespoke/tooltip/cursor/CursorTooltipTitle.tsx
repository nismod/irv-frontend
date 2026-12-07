import type { ReactNode } from 'react';

import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';

type CursorTooltipTitleProps = {
  children: ReactNode;
};

/**
 * Place / category title for cursor cards.
 * Same `SurfaceTitle` secondary recipe as chart panel titles.
 */
export function CursorTooltipTitle({ children }: CursorTooltipTitleProps) {
  return (
    <SurfaceTitle as="p" level="secondary" className="min-w-0 break-words">
      {children}
    </SurfaceTitle>
  );
}
