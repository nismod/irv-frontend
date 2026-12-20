import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useCapitalStockLayerControls } from '@/pages/national/exposure/capital-stock/capitalStockAtoms';
import { useCapitalStockProfile } from '@/pages/national/exposure/capital-stock/useCapitalStockProfile';
import { buildCapitalStockSectorRows } from '@/pages/national/shared/composition/capitalStockComposition';
import { CapitalStockSectorChart } from '@/pages/national/shared/composition/CapitalStockSectorChart';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import { nextCategorySelection } from '@/pages/national/shared/series/nextCategorySelection';

type CapitalStockSectorDetailChartProps = {
  iso3: NationalIso3;
};

/** Sector composition for Overview and Detail — same capital-stock profile query. */
export function CapitalStockSectorDetailChart({ iso3 }: CapitalStockSectorDetailChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { sector, setSector, displayMode } = useCapitalStockLayerControls();
  const isPercentage = displayMode === 'percentage';

  const profile = useCapitalStockProfile(iso3, admId, true);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (data == null && !isPending && !isError) {
    return null;
  }

  const sectorRows = data ? buildCapitalStockSectorRows(data.sectors) : [];

  return (
    <CapitalStockSectorChart
      subtitle={placeSubtitle}
      rows={sectorRows}
      busy={isPending}
      error={isError}
      isPercentage={isPercentage}
      total={data ? barMarkValue(data.sectors.total.value) : null}
      selectedId={sector === 'total' ? null : sector}
      onCategorySelect={(id) => setSector(nextCategorySelection(sector, id, 'total'))}
    />
  );
}
