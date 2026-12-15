import { useRoadsLayerControls } from '@/pages/national/exposure/roads/roadsAtoms';
import { RoadsFields } from '@/pages/national/exposure/roads/RoadsFields';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview Roads controls (road class). Same jotai atom as `RoadsCard` so
 * Map and Overview stay in sync. Rendered as the first mosaic tile via
 * `RoadsFiguresBody` `controls`.
 */
export function RoadsControlsPanel() {
  const { roadClass, setRoadClass } = useRoadsLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Roads display controls">
      <RoadsFields roadClass={roadClass} onRoadClassChange={setRoadClass} />
    </OverviewFigureControls>
  );
}
