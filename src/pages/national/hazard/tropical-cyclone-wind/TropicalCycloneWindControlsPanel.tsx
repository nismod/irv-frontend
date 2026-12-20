import { useTropicalCycloneWindLayerControls } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindAtoms';
import { TropicalCycloneWindFields } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindFields';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview Tropical Cyclone Wind controls (return period, threshold, area /
 * percentage). Same jotai atoms as `TropicalCycloneWindCard` so Map and
 * Overview stay in sync. Rendered as the first mosaic tile via
 * `TropicalCycloneWindFiguresBody` `controls`.
 */
export function TropicalCycloneWindControlsPanel() {
  const { returnPeriod, setReturnPeriod, threshold, setThreshold, displayMode, setDisplayMode } =
    useTropicalCycloneWindLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Tropical cyclone wind display controls">
      <TropicalCycloneWindFields
        returnPeriod={returnPeriod}
        onReturnPeriodChange={setReturnPeriod}
        threshold={threshold}
        onThresholdChange={setThreshold}
        displayMode={displayMode}
        onDisplayModeChange={setDisplayMode}
      />
    </OverviewFigureControls>
  );
}
