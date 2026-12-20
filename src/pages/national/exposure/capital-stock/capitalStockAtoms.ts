import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import {
  ABSOLUTE_PERCENTAGE_OPTIONS,
  type AbsolutePercentageMode,
} from '@/pages/national/shared/controls/absolutePercentage';
import {
  CAPITAL_STOCK_SECTOR_OPTIONS,
  type CapitalStockSector,
} from '@/pages/national/shared/controls/capitalStockSectors';

/** Session: sector for the Exposure Capital Stock card. Not URL-mirrored. */
export const capitalStockSectorAtom = atom<CapitalStockSector>(
  CAPITAL_STOCK_SECTOR_OPTIONS[0].value,
);

/** Session: totals vs percentages for the Exposure Capital Stock card. Not URL-mirrored. */
export const capitalStockDisplayModeAtom = atom<AbsolutePercentageMode>(
  ABSOLUTE_PERCENTAGE_OPTIONS[0].id,
);

/** Session controls for the Exposure Capital Stock card. Cards should use this hook. */
export function useCapitalStockLayerControls() {
  const sector = useAtomValue(capitalStockSectorAtom);
  const setSector = useSetAtom(capitalStockSectorAtom);
  const displayMode = useAtomValue(capitalStockDisplayModeAtom);
  const setDisplayMode = useSetAtom(capitalStockDisplayModeAtom);

  return useMemo(
    () => ({
      sector,
      setSector,
      displayMode,
      setDisplayMode,
    }),
    [displayMode, sector, setDisplayMode, setSector],
  );
}
