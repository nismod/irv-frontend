import { useCapitalStockLayerControls } from '@/pages/national/exposure/capital-stock/capitalStockAtoms';
import { CapitalStockFields } from '@/pages/national/exposure/capital-stock/CapitalStockFields';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';

/**
 * Overview Capital Stock controls (sector, plus totals / percentages for a
 * single sector). Same jotai atoms as `CapitalStockCard` so Map and Overview
 * stay in sync. Rendered as the first mosaic tile via `CapitalStockFiguresBody`
 * `controls`.
 */
export function CapitalStockControlsPanel() {
  const { sector, setSector, displayMode, setDisplayMode } = useCapitalStockLayerControls();

  return (
    <OverviewFigureControls ariaLabel="Capital stock display controls">
      <CapitalStockFields
        sector={sector}
        onSectorChange={setSector}
        displayMode={displayMode}
        onDisplayModeChange={setDisplayMode}
      />
    </OverviewFigureControls>
  );
}
