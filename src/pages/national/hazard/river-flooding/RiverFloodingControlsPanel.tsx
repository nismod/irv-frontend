import { useRiverFloodingLayerControls } from '@/pages/national/hazard/river-flooding/riverFloodingAtoms';
import { RiverFloodingFields } from '@/pages/national/hazard/river-flooding/RiverFloodingFields';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview River Flooding controls (return period, flood metric). Same jotai
 * atoms as `RiverFloodingCard` so Map and Overview stay in sync. Rendered as
 * the first mosaic tile via `RiverFloodingFiguresBody` `controls`.
 */
export function RiverFloodingControlsPanel() {
  const { returnPeriod, setReturnPeriod, metric, setMetric } = useRiverFloodingLayerControls();

  return (
    <OverviewFigureControls ariaLabel="River flooding display controls">
      <RiverFloodingFields
        returnPeriod={returnPeriod}
        onReturnPeriodChange={setReturnPeriod}
        metric={metric}
        onMetricChange={setMetric}
      />
    </OverviewFigureControls>
  );
}
