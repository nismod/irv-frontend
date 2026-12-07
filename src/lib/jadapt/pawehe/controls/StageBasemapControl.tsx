import { MapStyleControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/MapStyleControlButton';
import { backgroundToMapStyle, mapStyleToBackground } from '@/lib/pawehe/controls/basemapStyle';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useDashboardBasemap } from '@/lib/pawehe/session/useDashboardBasemap';

type StageBasemapControlProps = {
  /** Same scope as the `PaweheStage` that reads this session. */
  scope: RouteSessionScope;
  /** Initial open for the uncontrolled popover — Storybook snapshots only. */
  defaultOpen?: boolean;
};

/**
 * Map or satellite basemap, plus a labels toggle, for a scoped session.
 *
 * Renders mukhda `MapStyleControlButton` and writes the atoms `PaweheStage`
 * resolves. Requires a parent `PaweheProvider`. The map option is stored as
 * portolano background `"map"`.
 */
export function StageBasemapControl({ scope, defaultOpen }: StageBasemapControlProps) {
  const { background, showLabels, setBackground, setShowLabels } = useDashboardBasemap(scope);

  return (
    <MapStyleControlButton
      value={backgroundToMapStyle(background)}
      onValueChange={(next) => setBackground(mapStyleToBackground(next))}
      showLabels={showLabels}
      onShowLabelsChange={setShowLabels}
      defaultOpen={defaultOpen}
    />
  );
}
