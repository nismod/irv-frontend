import { PanelBottom, PanelBottomClose, PanelRight, PanelRightClose } from 'lucide-react';
import type { ComponentPropsWithoutRef, ReactElement } from 'react';

import { ControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/controls/ControlButton';
import type { SplitPanelPlacement } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';

export type PanelVisibilityToggleProps = Omit<
  ComponentPropsWithoutRef<typeof ControlButton>,
  'ariaLabel' | 'children' | 'onClick' | 'tooltipLabel'
> & {
  panelOpen: boolean;
  onToggle: () => void;
  /** Which edge hosts the opaque pane — drives icon choice. */
  placement: SplitPanelPlacement;
  ariaLabel?: string;
};

/** Lucide mark for the current open/placement pair. */
function panelVisibilityIcon(panelOpen: boolean, placement: SplitPanelPlacement): ReactElement {
  const isSidePlacement = placement === 'right';

  if (panelOpen) {
    return isSidePlacement ? <PanelRightClose /> : <PanelBottomClose />;
  }

  return isSidePlacement ? <PanelRight /> : <PanelBottom />;
}

/** Presentational show/hide control for an opaque split-panel pane. */
export function PanelVisibilityToggle({
  panelOpen,
  onToggle,
  placement,
  ariaLabel,
  ...props
}: PanelVisibilityToggleProps) {
  const actionLabel = ariaLabel ?? (panelOpen ? 'Hide detail panel' : 'Show detail panel');

  return (
    <ControlButton onClick={onToggle} ariaLabel={actionLabel} {...props}>
      {panelVisibilityIcon(panelOpen, placement)}
    </ControlButton>
  );
}
