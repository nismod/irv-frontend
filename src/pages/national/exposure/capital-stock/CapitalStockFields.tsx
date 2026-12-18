import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  ABSOLUTE_PERCENTAGE_INFO,
  ABSOLUTE_PERCENTAGE_LABEL,
  ABSOLUTE_PERCENTAGE_OPTIONS,
  type AbsolutePercentageMode,
} from '@/pages/national/shared/controls/absolutePercentage';
import {
  CAPITAL_STOCK_SECTOR_INFO,
  CAPITAL_STOCK_SECTOR_LABEL,
  CAPITAL_STOCK_SECTOR_OPTIONS,
  type CapitalStockSector,
} from '@/pages/national/shared/controls/capitalStockSectors';

/**
 * Sector select, plus the totals / percentages toggle when a single sector is
 * chosen (the all-sector total has no percentage view). Hidden display-mode
 * selections are kept in session. Shared by the drawer `CapitalStockCard` and
 * the Overview `CapitalStockControlsPanel`; both bind the same jotai atoms via
 * `useCapitalStockLayerControls`.
 */
export function CapitalStockFields({
  sector,
  onSectorChange,
  displayMode,
  onDisplayModeChange,
}: {
  sector: CapitalStockSector;
  onSectorChange: (sector: CapitalStockSector) => void;
  displayMode: AbsolutePercentageMode;
  onDisplayModeChange: (displayMode: AbsolutePercentageMode) => void;
}) {
  return (
    <>
      <SelectField
        label={CAPITAL_STOCK_SECTOR_LABEL}
        info={CAPITAL_STOCK_SECTOR_INFO}
        options={CAPITAL_STOCK_SECTOR_OPTIONS}
        value={sector}
        onValueChange={onSectorChange}
      />
      {sector !== 'total' ? (
        <SegmentedControlField
          label={ABSOLUTE_PERCENTAGE_LABEL}
          info={ABSOLUTE_PERCENTAGE_INFO}
          ariaLabel={ABSOLUTE_PERCENTAGE_LABEL}
          options={ABSOLUTE_PERCENTAGE_OPTIONS}
          value={displayMode}
          onValueChange={onDisplayModeChange}
        />
      ) : null}
    </>
  );
}
