import { useSlopeVegetationLayerControls } from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationAtoms';
import { SlopeVegetationFields } from '@/pages/national/adaptation-potential/slope-vegetation/SlopeVegetationFields';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview Slope Vegetation controls (land-use class, metric, and the planting
 * approach while Metric is Cost). Same jotai atoms as `SlopeVegetationCard` so
 * Map and Overview stay in sync. Rendered as the first mosaic tile via
 * `NbsFiguresBody` `controls`.
 */
export function SlopeVegetationControlsPanel() {
  const { landUse, setLandUse, metric, setMetric, approach, setApproach } =
    useSlopeVegetationLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Slope vegetation display controls">
      <SlopeVegetationFields
        landUse={landUse}
        onLandUseChange={setLandUse}
        metric={metric}
        onMetricChange={setMetric}
        approach={approach}
        onApproachChange={setApproach}
      />
    </OverviewFigureControls>
  );
}
