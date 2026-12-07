import type { ReactNode } from 'react';

import type { SplitPanelPlacement } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';

import { PanelPlacementToggle } from './PanelPlacementToggle';
import { PanelVisibilityToggle } from './PanelVisibilityToggle';

export type PanelToggleControlsProps = {
  panelOpen: boolean;
  placement: SplitPanelPlacement;
  onVisibilityToggle: () => void;
  /** When omitted, the stack shows visibility only. */
  onPlacementToggle?: () => void;
  placementDisabled?: boolean;
  visibilityAriaLabel?: string;
};

/**
 * Panel visibility and optional placement controls for a control stack.
 * Spread into ControlPanel children. The placement toggle renders only when
 * the pane is open and `onPlacementToggle` is set.
 */
export function panelToggleControls({
  panelOpen,
  placement,
  onVisibilityToggle,
  onPlacementToggle,
  placementDisabled,
  visibilityAriaLabel,
}: PanelToggleControlsProps): ReactNode[] {
  return [
    <PanelVisibilityToggle
      key="panel-visibility"
      panelOpen={panelOpen}
      placement={placement}
      onToggle={onVisibilityToggle}
      ariaLabel={visibilityAriaLabel}
    />,
    panelOpen && onPlacementToggle ? (
      <PanelPlacementToggle
        key="panel-placement"
        placement={placement}
        onToggle={onPlacementToggle}
        disabled={placementDisabled}
      />
    ) : null,
  ].filter(Boolean);
}
