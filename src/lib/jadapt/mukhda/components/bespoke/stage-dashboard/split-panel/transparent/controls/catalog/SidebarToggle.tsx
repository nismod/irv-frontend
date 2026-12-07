import { ChevronLeft, ChevronRight, PanelLeft } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

import { useStageSheet } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stageSheetContext';

import { ControlButton } from '../generic/ControlButton';

export type SidebarToggleProps = Omit<
  ComponentPropsWithoutRef<typeof ControlButton>,
  'ariaLabel' | 'children' | 'tooltipLabel'
> & {
  /** When true, drawer column is expanded — shows collapse affordance. */
  drawerOpen: boolean;
  ariaLabel?: string;
};

/**
 * Sidebar expand/collapse control for stage control stacks.
 * Inside StageDashboard on a narrow viewport this opens the drawer sheet
 * and does not change the desktop column.
 */
export function SidebarToggle({
  drawerOpen,
  ariaLabel = 'Toggle sidebar',
  onClick,
  ...props
}: SidebarToggleProps) {
  const sheet = useStageSheet();

  if (sheet?.mobile) {
    const label = sheet.open ? 'Close sidebar' : 'Open sidebar';
    return (
      <ControlButton ariaLabel={label} onClick={sheet.toggle} {...props}>
        <PanelLeft />
      </ControlButton>
    );
  }

  return (
    <ControlButton ariaLabel={ariaLabel} onClick={onClick} {...props}>
      {drawerOpen ? <ChevronLeft /> : <ChevronRight />}
    </ControlButton>
  );
}
