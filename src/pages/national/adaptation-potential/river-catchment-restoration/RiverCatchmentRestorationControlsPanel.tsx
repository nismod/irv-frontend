import { useRiverCatchmentRestorationLayerControls } from '@/pages/national/adaptation-potential/river-catchment-restoration/riverCatchmentRestorationAtoms';
import { RiverCatchmentRestorationFields } from '@/pages/national/adaptation-potential/river-catchment-restoration/RiverCatchmentRestorationFields';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview River Catchment Restoration controls (metric, and the planting
 * approach while Metric is Cost). Same jotai atoms as
 * `RiverCatchmentRestorationCard` so Map and Overview stay in sync. Rendered
 * as the first mosaic tile via `NbsFiguresBody` `controls`.
 */
export function RiverCatchmentRestorationControlsPanel() {
  const { metric, setMetric, approach, setApproach } = useRiverCatchmentRestorationLayerControls();

  return (
    <OverviewFigureControls ariaLabel="River catchment restoration display controls">
      <RiverCatchmentRestorationFields
        metric={metric}
        onMetricChange={setMetric}
        approach={approach}
        onApproachChange={setApproach}
      />
    </OverviewFigureControls>
  );
}
