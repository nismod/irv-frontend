import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiskCapitalStockLayerControls } from '@/pages/national/risk/capital-stock/riskCapitalStockAtoms';
import {
  RISK_CAPITAL_STOCK_SECTOR_CHART_TITLE,
  riskCapitalStockMetricLabel,
} from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import { useRiskCapitalStockProfile } from '@/pages/national/risk/capital-stock/useRiskCapitalStockProfile';
import { buildCapitalStockSectorRows } from '@/pages/national/shared/composition/capitalStockComposition';
import { CapitalStockSectorChart } from '@/pages/national/shared/composition/CapitalStockSectorChart';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { chartSubtitle } from '@/pages/national/shared/profile/profileBlockTitle';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import { nextCategorySelection } from '@/pages/national/shared/series/nextCategorySelection';

type RiskCapitalStockSectorDetailChartProps = {
  iso3: NationalIso3;
};

/** Sector loss chart for Overview and Detail — same risk capital-stock profile query. */
export function RiskCapitalStockSectorDetailChart({
  iso3,
}: RiskCapitalStockSectorDetailChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { sector, setSector, riskMetric } = useRiskCapitalStockLayerControls();

  const profile = useRiskCapitalStockProfile(iso3, admId, riskMetric, true);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const metricLabel = riskCapitalStockMetricLabel(riskMetric);
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (data == null && !isPending && !isError) {
    return null;
  }

  const sectorRows = data ? buildCapitalStockSectorRows(data.sectors) : [];

  return (
    <CapitalStockSectorChart
      title={RISK_CAPITAL_STOCK_SECTOR_CHART_TITLE}
      subtitle={chartSubtitle(placeSubtitle, metricLabel)}
      rows={sectorRows}
      busy={isPending}
      error={isError}
      selectedId={sector === 'total' ? null : sector}
      onCategorySelect={(id) => setSector(nextCategorySelection(sector, id, 'total'))}
    />
  );
}
