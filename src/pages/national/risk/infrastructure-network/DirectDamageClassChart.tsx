import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';

import { useDirectDamageLayerControls } from '@/pages/national/risk/infrastructure-network/directDamageAtoms';
import {
  DIRECT_DAMAGE_CLASS_CHART_EMPTY,
  DIRECT_DAMAGE_CLASS_CHART_TITLE,
} from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import { directDamageClassPendingSlots } from '@/pages/national/risk/infrastructure-network/directDamageProfile';
import {
  compositionCenterTotal,
  CompositionDoughnutCenter,
} from '@/pages/national/shared/composition/CompositionDoughnutCenter';
import {
  PlaceCompositionChart,
  type PlaceCompositionRow,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { useCompositionMarkState } from '@/pages/national/shared/composition/useCompositionMarkState';
import { compactUsdFormatter, USD_LABEL } from '@/pages/national/shared/format/usdFormat';
import { PROFILE_PENDING_VALUE } from '@/pages/national/shared/profile/profileCellLabels';
import { nextCategorySelection } from '@/pages/national/shared/series/nextCategorySelection';

const CLASS_PENDING_SLOTS = directDamageClassPendingSlots();

type DirectDamageClassChartProps = {
  /** Place, admin level, hazard, and infrastructure for this chart. */
  subtitle: string;
  rows: readonly PlaceCompositionRow[];
  busy: boolean;
  error: boolean;
};

/**
 * Expected annual damage split by road class. Caption toggles Share
 * (default) and Compare. Marks are USD/year; tooltip share is of published
 * All (a missing All drops the parenthesis). Center All dismisses a pinned
 * class. Mount only for Flooding + roads. A class click writes the map
 * selection.
 */
export function DirectDamageClassChart({
  subtitle,
  rows,
  busy,
  error,
}: DirectDamageClassChartProps) {
  const { roadClass, setRoadClass } = useDirectDamageLayerControls();
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState();
  const selectRoadClass = (id: string) => setRoadClass(nextCategorySelection(roadClass, id, 'all'));

  const selectedId = roadClass !== 'all' ? roadClass : null;
  const clearToAll = selectedId != null ? () => setRoadClass('all') : undefined;

  const centerValue =
    busy || error
      ? PROFILE_PENDING_VALUE
      : compositionCenterTotal(null, rows, compactUsdFormatter, PROFILE_PENDING_VALUE);

  return (
    <PlaceCompositionChart
      title={DIRECT_DAMAGE_CLASS_CHART_TITLE}
      subtitle={subtitle}
      mark={compositionMark}
      markCaption={
        <CompositionMarkCaption
          label={markCaption.label}
          ariaLabel={markCaption.ariaLabel}
          pressed={showBars}
          onClick={toggle}
        />
      }
      center={
        <CompositionDoughnutCenter
          label="All"
          value={centerValue}
          wholeEmphasized={selectedId == null}
          onDismiss={clearToAll}
          dismissLabel="Show all"
        />
      }
      rows={rows}
      pendingSlots={CLASS_PENDING_SLOTS}
      busy={busy}
      error={error}
      isPercentage={false}
      sizeLabel={USD_LABEL}
      emptyMessage={DIRECT_DAMAGE_CLASS_CHART_EMPTY}
      formatBarEnd={compactUsdFormatter}
      formatTooltipValue={compactUsdFormatter}
      selectedId={selectedId}
      onCategorySelect={selectRoadClass}
      onSelectionDismiss={clearToAll}
      selectionDismissLabel="Show all"
      selectionEmptyLabel="All"
    />
  );
}
