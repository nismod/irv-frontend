import type { ReactNode } from 'react';

import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';
import { tooltipValueWithCompactUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';

import { useRoadsLayerControls } from '@/pages/national/exposure/roads/roadsAtoms';
import {
  ROADS_CLASS_CHART_EMPTY,
  ROADS_CLASS_CHART_TITLE,
  ROADS_UNIT_LABEL,
} from '@/pages/national/exposure/roads/roadsCopy';
import { roadsClassPendingSlots } from '@/pages/national/exposure/roads/roadsProfile';
import {
  compositionCenterTotal,
  CompositionDoughnutCenter,
} from '@/pages/national/shared/composition/CompositionDoughnutCenter';
import {
  PlaceCompositionChart,
  type PlaceCompositionRow,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { useCompositionMarkState } from '@/pages/national/shared/composition/useCompositionMarkState';
import { compactKmFormatter, kmFormatter } from '@/pages/national/shared/format/kmFormat';
import { PROFILE_PENDING_VALUE } from '@/pages/national/shared/profile/profileCellLabels';
import { nextCategorySelection } from '@/pages/national/shared/series/nextCategorySelection';

const CLASS_PENDING_SLOTS = roadsClassPendingSlots();

type RoadsClassChartProps = {
  /** Defaults to `ROADS_CLASS_CHART_TITLE` (same on overview and detail). */
  title?: string;
  /** Same place line as the profile header, e.g. ``Kenya · Admin 0``. */
  subtitle: string;
  /** One figure before the encoding legend, such as the published total. */
  figures?: ReactNode;
  rows: readonly PlaceCompositionRow[];
  busy: boolean;
  error: boolean;
};

/**
 * Class composition for the same place as the All figure. Caption toggles
 * Share (default) and Compare. Both marks are km. Center All
 * dismisses a pinned class. A missing class drops that bar only. No
 * percentage axis.
 */
export function RoadsClassChart({
  title = ROADS_CLASS_CHART_TITLE,
  subtitle,
  figures,
  rows,
  busy,
  error,
}: RoadsClassChartProps) {
  const { roadClass, setRoadClass } = useRoadsLayerControls();
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState();
  const selectRoadClass = (id: string) => setRoadClass(nextCategorySelection(roadClass, id, 'all'));

  const selectedId = roadClass !== 'all' ? roadClass : null;
  const clearToAll = selectedId != null ? () => setRoadClass('all') : undefined;

  const centerValue =
    busy || error
      ? PROFILE_PENDING_VALUE
      : compositionCenterTotal(null, rows, compactKmFormatter, PROFILE_PENDING_VALUE);

  return (
    <PlaceCompositionChart
      title={title}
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
      figures={figures}
      rows={rows}
      pendingSlots={CLASS_PENDING_SLOTS}
      busy={busy}
      error={error}
      isPercentage={false}
      sizeLabel={ROADS_UNIT_LABEL}
      emptyMessage={ROADS_CLASS_CHART_EMPTY}
      formatBarEnd={compactKmFormatter}
      formatTooltipValue={tooltipValueWithCompactUnit(kmFormatter, ROADS_UNIT_LABEL)}
      selectedId={selectedId}
      onCategorySelect={selectRoadClass}
      onSelectionDismiss={clearToAll}
      selectionDismissLabel="Show all"
      selectionEmptyLabel="All"
    />
  );
}
