import {
  DIRECT_DAMAGE_INFRASTRUCTURE_CHART_EMPTY,
  DIRECT_DAMAGE_INFRASTRUCTURE_CHART_TITLE,
} from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import { directDamageInfrastructurePendingSlots } from '@/pages/national/risk/infrastructure-network/directDamageProfile';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import { FLOODING_INFRASTRUCTURE_TYPES } from '@/pages/national/risk/infrastructure-network/infrastructureType';
import {
  PlaceCompositionChart,
  type PlaceCompositionRow,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { compactUsdFormatter, USD_LABEL } from '@/pages/national/shared/format/usdFormat';
import { isCategoryOptionId } from '@/pages/national/shared/series/nextCategorySelection';

const INFRASTRUCTURE_PENDING_SLOTS = directDamageInfrastructurePendingSlots();

type DirectDamageInfrastructureChartProps = {
  /** Place and hazard for this chart (infrastructure type is the axis). */
  subtitle: string;
  rows: readonly PlaceCompositionRow[];
  busy: boolean;
  error: boolean;
};

/**
 * Flooding Roads vs Rail expected annual damage — peer bars only.
 * Not a composition of a network whole (no doughnut / sum center / share).
 * A category click sets infrastructure type for the map and ranking;
 * re-clicking the selected type is a no-op. Mount only when hazard is Flooding.
 */
export function DirectDamageInfrastructureChart({
  subtitle,
  rows,
  busy,
  error,
}: DirectDamageInfrastructureChartProps) {
  const { infrastructureType, setInfrastructureType } = useInfrastructureNetworkRiskControls();

  const selectType = (id: string) => {
    if (!isCategoryOptionId(id, FLOODING_INFRASTRUCTURE_TYPES)) {
      return;
    }
    if (id === infrastructureType) {
      return;
    }
    setInfrastructureType(id);
  };

  const selectedId = isCategoryOptionId(infrastructureType, FLOODING_INFRASTRUCTURE_TYPES)
    ? infrastructureType
    : null;

  return (
    <PlaceCompositionChart
      title={DIRECT_DAMAGE_INFRASTRUCTURE_CHART_TITLE}
      subtitle={subtitle}
      rows={rows}
      pendingSlots={INFRASTRUCTURE_PENDING_SLOTS}
      busy={busy}
      error={error}
      isPercentage={false}
      sizeLabel={USD_LABEL}
      emptyMessage={DIRECT_DAMAGE_INFRASTRUCTURE_CHART_EMPTY}
      formatBarEnd={compactUsdFormatter}
      formatTooltipValue={compactUsdFormatter}
      selectedId={selectedId}
      onCategorySelect={selectType}
    />
  );
}
