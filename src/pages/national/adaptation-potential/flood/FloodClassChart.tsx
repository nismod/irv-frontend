import type { ReactNode } from 'react';

import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';
import { tooltipValueWithCompactUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';

import {
  FLOOD_URBANISATION_CHART_EMPTY,
  FLOOD_URBANISATION_CHART_TITLE,
} from '@/pages/national/adaptation-potential/flood/floodCopy';
import { floodUrbanisationPendingSlots } from '@/pages/national/adaptation-potential/flood/floodProfile';
import { useRiverNetworkContextLayerControls } from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextAtoms';
import {
  compositionCenterTotal,
  CompositionDoughnutCenter,
} from '@/pages/national/shared/composition/CompositionDoughnutCenter';
import {
  PlaceCompositionChart,
  type PlaceCompositionRow,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { useCompositionMarkState } from '@/pages/national/shared/composition/useCompositionMarkState';
import { compactKmFormatter, KM_LABEL, kmFormatter } from '@/pages/national/shared/format/kmFormat';
import { PROFILE_PENDING_VALUE } from '@/pages/national/shared/profile/profileCellLabels';
import { nextCategorySelection } from '@/pages/national/shared/series/nextCategorySelection';

const URBANISATION_PENDING = floodUrbanisationPendingSlots();

type FloodClassChartProps = {
  subtitle: string;
  /** One figure before the encoding legend, such as the published total. */
  figures?: ReactNode;
  rows: readonly PlaceCompositionRow[];
  busy: boolean;
  error: boolean;
};

/**
 * River length split by urbanisation. Defaults to Compare (bars); caption
 * toggles Share ↔ Compare. Marks are km. Center Total dismisses a pinned
 * class. Chart + card own the urbanisation pin.
 */
export function FloodClassChart({ subtitle, figures, rows, busy, error }: FloodClassChartProps) {
  const { urbanisation, setUrbanisation } = useRiverNetworkContextLayerControls();
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState('bars');
  const selectUrbanisation = (id: string) =>
    setUrbanisation(nextCategorySelection(urbanisation, id, 'total'));

  const selectedId = urbanisation !== 'total' ? urbanisation : null;
  const clearToTotal = selectedId != null ? () => setUrbanisation('total') : undefined;

  const centerValue =
    busy || error
      ? PROFILE_PENDING_VALUE
      : compositionCenterTotal(null, rows, compactKmFormatter, PROFILE_PENDING_VALUE);

  return (
    <PlaceCompositionChart
      title={FLOOD_URBANISATION_CHART_TITLE}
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
          label="Total"
          value={centerValue}
          wholeEmphasized={selectedId == null}
          onDismiss={clearToTotal}
          dismissLabel="Show total"
        />
      }
      figures={figures}
      rows={rows}
      pendingSlots={URBANISATION_PENDING}
      busy={busy}
      error={error}
      isPercentage={false}
      sizeLabel={KM_LABEL}
      emptyMessage={FLOOD_URBANISATION_CHART_EMPTY}
      formatBarEnd={compactKmFormatter}
      formatTooltipValue={tooltipValueWithCompactUnit(kmFormatter, KM_LABEL)}
      selectedId={selectedId}
      onCategorySelect={selectUrbanisation}
      onSelectionDismiss={clearToTotal}
      selectionDismissLabel="Show total"
      selectionEmptyLabel="Total"
    />
  );
}
