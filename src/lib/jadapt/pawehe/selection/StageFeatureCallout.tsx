import type { ReactNode } from 'react';

import { DetailCallout } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/detail-callout/DetailCallout';
import type { DashboardSelection } from '@/lib/pawehe/session/dashboardSelectionAtoms';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useDashboardSelection } from '@/lib/pawehe/session/useDashboardSelection';

export type StageFeatureCalloutProps = {
  scope: RouteSessionScope;
  title: (selection: DashboardSelection) => string;
  subtitle?: (selection: DashboardSelection) => string | undefined;
  leading?: (selection: DashboardSelection) => ReactNode;
  /** Body for the pinned feature — typically `DetailCalloutFields`. */
  body?: (selection: DashboardSelection) => ReactNode;
  footer?: (selection: DashboardSelection) => ReactNode;
};

/**
 * Fixed card for the scoped pin. Mount in `topRight`.
 * Renders nothing until a feature is pinned. Close clears the pin.
 * Pass `footer` for a pane toggle — this join does not bake View details.
 */
export function StageFeatureCallout({
  scope,
  title,
  subtitle,
  leading,
  body,
  footer,
}: StageFeatureCalloutProps) {
  const { selection, clearSelection } = useDashboardSelection(scope);

  if (!selection) {
    return null;
  }

  return (
    <DetailCallout
      title={title(selection)}
      subtitle={subtitle?.(selection)}
      leading={leading?.(selection)}
      footer={footer?.(selection)}
      showClose
      onClose={clearSelection}
    >
      {body?.(selection)}
    </DetailCallout>
  );
}
