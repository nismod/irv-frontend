import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

import type { CapitalStockRiskMetric } from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import {
  CAPITAL_STOCK_SECTOR_OPTIONS,
  type CapitalStockSector,
} from '@/pages/national/shared/controls/capitalStockSectors';

/** Session: sector for the Risk Capital Stock card. Not URL-mirrored. */
export const riskCapitalStockSectorAtom = atom<CapitalStockSector>(
  CAPITAL_STOCK_SECTOR_OPTIONS[0].value,
);

/** Session: risk metric for Risk Capital Stock. Not URL-mirrored. */
export const riskCapitalStockMetricAtom = atom<CapitalStockRiskMetric>(
  'average_annual_loss_protected',
);

/** Session controls for the Risk Capital Stock card. Cards should use this hook. */
export function useRiskCapitalStockLayerControls() {
  const sector = useAtomValue(riskCapitalStockSectorAtom);
  const setSector = useSetAtom(riskCapitalStockSectorAtom);
  const riskMetric = useAtomValue(riskCapitalStockMetricAtom);
  const setRiskMetric = useSetAtom(riskCapitalStockMetricAtom);

  return useMemo(
    () => ({
      sector,
      setSector,
      riskMetric,
      setRiskMetric,
    }),
    [riskMetric, sector, setRiskMetric, setSector],
  );
}
