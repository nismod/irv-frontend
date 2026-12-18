import { usePopulationLayerControls } from '@/pages/national/exposure/population/populationAtoms';
import { PopulationFields } from '@/pages/national/exposure/population/PopulationFields';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview Population controls (demographic group, plus totals /
 * percentages for a single group). Same jotai atoms as `PopulationCard` so
 * Map and Overview stay in sync. Rendered as the first mosaic tile via
 * `PopulationFiguresBody` `controls`.
 */
export function PopulationControlsPanel() {
  const { populationGroup, setPopulationGroup, displayMode, setDisplayMode } =
    usePopulationLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Population display controls">
      <PopulationFields
        populationGroup={populationGroup}
        onPopulationGroupChange={setPopulationGroup}
        displayMode={displayMode}
        onDisplayModeChange={setDisplayMode}
      />
    </OverviewFigureControls>
  );
}
