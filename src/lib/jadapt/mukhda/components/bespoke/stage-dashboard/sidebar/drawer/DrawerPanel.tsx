import type { ReactNode } from 'react';

import { DrawerSectionStack } from './DrawerSectionStack';

type DrawerPanelProps = {
  children?: ReactNode;
  'aria-label'?: string;
};

/**
 * Drawer body — padding and section stack. Not a scroller; the drawer column
 * owns ScrollArea. Bottom pad is larger (`--muk-drawer-panel-padding-bottom`)
 * so the last card clears the fold and chart hovers have room.
 */
export function DrawerPanel({ children, 'aria-label': ariaLabel }: DrawerPanelProps) {
  return (
    <div
      aria-label={ariaLabel}
      style={{
        paddingInline: 'var(--muk-drawer-panel-padding)',
        paddingTop: 'var(--muk-drawer-panel-padding)',
        paddingBottom: 'var(--muk-drawer-panel-padding-bottom)',
      }}
    >
      <DrawerSectionStack>{children}</DrawerSectionStack>
    </div>
  );
}
