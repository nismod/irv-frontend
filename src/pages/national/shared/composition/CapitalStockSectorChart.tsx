import type { ReactNode } from 'react';

import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';

import { capitalStockSizeLegendLabel } from '@/pages/national/exposure/capital-stock/capitalStockCopy';
import {
  CAPITAL_STOCK_SECTOR_CHART_EMPTY,
  CAPITAL_STOCK_SECTOR_CHART_TITLE,
  CAPITAL_STOCK_SECTOR_SHARE_EMPTY,
  capitalStockSectorPendingSlots,
} from '@/pages/national/shared/composition/capitalStockComposition';
import {
  compositionCenterTotal,
  CompositionDoughnutCenter,
} from '@/pages/national/shared/composition/CompositionDoughnutCenter';
import {
  PlaceCompositionChart,
  type PlaceCompositionRow,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { useCompositionMarkState } from '@/pages/national/shared/composition/useCompositionMarkState';
import { peoplePercentFormatter } from '@/pages/national/shared/format/peopleFormat';
import { compactUsdFormatter } from '@/pages/national/shared/format/usdFormat';
import { PROFILE_PENDING_VALUE } from '@/pages/national/shared/profile/profileCellLabels';

const SECTOR_PENDING_SLOTS = capitalStockSectorPendingSlots();

type CapitalStockSectorChartProps = {
  /** Chart title. Defaults to the drawer title. */
  title?: string;
  /** Place line for the chart subtitle. */
  subtitle: string;
  /** One figure before the encoding legend, such as the published total. */
  figures?: ReactNode;
  rows: readonly PlaceCompositionRow[];
  busy: boolean;
  error: boolean;
  /**
   * Follow Absolute / Percentage on bars. Risk profiles stay USD (`false`).
   * Share always uses absolute sector values. A null `total` draws no
   * percentage bars.
   */
  isPercentage?: boolean;
  /** Published total. Null drops every share in percentage mode. */
  total?: number | null;
  /** Sector id when it is a bar. Null for Total. */
  selectedId?: string | null;
  onCategorySelect?: (id: string) => void;
};

/**
 * Sector composition for the same place as the Total figure. Caption toggles
 * Share (default) and Compare. Absolute Compare is USD; percentage Compare is
 * each sector’s share of the published total. Share is part-of-whole from
 * absolute USD. Center Total dismisses a pinned sector. A second click and
 * legend dismiss both snap back to Total. Used by exposure and risk
 * capital-stock profiles.
 */
export function CapitalStockSectorChart({
  title = CAPITAL_STOCK_SECTOR_CHART_TITLE,
  subtitle,
  figures,
  rows,
  busy,
  error,
  isPercentage = false,
  total = null,
  selectedId = null,
  onCategorySelect,
}: CapitalStockSectorChartProps) {
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState();
  const barPercentage = showBars && isPercentage;
  const shareBlocked = barPercentage && total == null && rows.length > 0;
  const showPercentBars = barPercentage && total != null;
  const clearToTotal =
    selectedId != null && onCategorySelect ? () => onCategorySelect('total') : undefined;

  const centerValue =
    busy || error
      ? PROFILE_PENDING_VALUE
      : compositionCenterTotal(total, rows, compactUsdFormatter, PROFILE_PENDING_VALUE);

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
          label="Total"
          value={centerValue}
          wholeEmphasized={selectedId == null}
          onDismiss={clearToTotal}
          dismissLabel="Show total"
        />
      }
      figures={figures}
      rows={shareBlocked ? [] : rows}
      pendingSlots={SECTOR_PENDING_SLOTS}
      busy={busy}
      error={error}
      isPercentage={barPercentage}
      sizeLabel={capitalStockSizeLegendLabel(showPercentBars)}
      emptyMessage={
        shareBlocked ? CAPITAL_STOCK_SECTOR_SHARE_EMPTY : CAPITAL_STOCK_SECTOR_CHART_EMPTY
      }
      formatBarEnd={showPercentBars ? peoplePercentFormatter : compactUsdFormatter}
      formatTooltipValue={showPercentBars ? peoplePercentFormatter : compactUsdFormatter}
      formatShareCount={showPercentBars ? compactUsdFormatter : undefined}
      selectedId={selectedId}
      onCategorySelect={onCategorySelect}
      onSelectionDismiss={clearToTotal}
      selectionDismissLabel="Show total"
      selectionEmptyLabel="Total"
    />
  );
}
