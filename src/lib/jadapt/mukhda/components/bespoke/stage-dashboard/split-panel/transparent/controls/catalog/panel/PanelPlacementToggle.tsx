import { FlipHorizontal, FlipVertical } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

import { ControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/controls/ControlButton';
import type { SplitPanelPlacement } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';

export type PanelPlacementToggleProps = Omit<
  ComponentPropsWithoutRef<typeof ControlButton>,
  'ariaLabel' | 'children' | 'onClick' | 'tooltipLabel'
> & {
  placement: SplitPanelPlacement;
  onToggle: () => void;
};

/** Presentational control that flips opaque pane placement between side and bottom. */
export function PanelPlacementToggle({
  placement,
  onToggle,
  disabled = false,
  ...props
}: PanelPlacementToggleProps) {
  const nextPlacement = placement === 'bottom' ? 'right' : 'bottom';
  const actionLabel = `Move panel to the ${nextPlacement}`;

  return (
    <ControlButton onClick={onToggle} disabled={disabled} ariaLabel={actionLabel} {...props}>
      {placement === 'bottom' ? <FlipHorizontal /> : <FlipVertical />}
    </ControlButton>
  );
}
