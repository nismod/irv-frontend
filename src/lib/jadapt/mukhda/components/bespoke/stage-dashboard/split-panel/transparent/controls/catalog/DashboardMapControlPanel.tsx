import type { ReactNode } from 'react';

import { ControlPanel } from '../generic/ControlPanel';
import { panelToggleControls, type PanelToggleControlsProps } from './panel/PanelToggleControls';

export type DashboardMapControlPanelProps = {
  leadingControls?: ReactNode;
  baseMapControl: ReactNode;
  zoomInControl: ReactNode;
  zoomOutControl: ReactNode;
  /** Optional fit control after zoom-out. Omit when the route has no home bounds. */
  fitBoundsControl?: ReactNode;
  panelToggles?: PanelToggleControlsProps;
  sidebarToggle?: ReactNode;
};

/**
 * Standard stage control stack — always-on controls first; optional pane
 * chrome after the chevron so those two buttons can appear without moving
 * zoom or the drawer toggle. All slots are controlled.
 */
export function DashboardMapControlPanel({
  leadingControls,
  baseMapControl,
  zoomInControl,
  zoomOutControl,
  fitBoundsControl,
  panelToggles,
  sidebarToggle,
}: DashboardMapControlPanelProps) {
  return (
    <ControlPanel>
      {leadingControls}
      {baseMapControl}
      {zoomInControl}
      {zoomOutControl}
      {fitBoundsControl}
      {sidebarToggle}
      {panelToggles ? panelToggleControls(panelToggles) : null}
    </ControlPanel>
  );
}
