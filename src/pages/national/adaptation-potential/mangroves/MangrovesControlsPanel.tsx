import { useMangrovesLayerControls } from '@/pages/national/adaptation-potential/mangroves/mangrovesAtoms';
import { MangrovesFields } from '@/pages/national/adaptation-potential/mangroves/MangrovesFields';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview Mangroves controls (shoreline condition, metric, and the
 * restoration approach while Metric is Cost). Same jotai atoms as
 * `MangrovesCard` so Map and Overview stay in sync. Rendered as the first
 * mosaic tile via `NbsFiguresBody` `controls`.
 */
export function MangrovesControlsPanel() {
  const { shoreline, setShoreline, metric, setMetric, approach, setApproach } =
    useMangrovesLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Mangroves display controls">
      <MangrovesFields
        shoreline={shoreline}
        onShorelineChange={setShoreline}
        metric={metric}
        onMetricChange={setMetric}
        approach={approach}
        onApproachChange={setApproach}
      />
    </OverviewFigureControls>
  );
}
