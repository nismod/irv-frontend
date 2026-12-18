import { useMemo, type ReactNode } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { StackedBarChart } from '@/lib/playfair/charts/band/stacked/StackedBarChart';
import { stackedBarSegmentEndLabel } from '@/lib/playfair/charts/band/stacked/stackedBarEndLabel';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { useChartHighlight } from '@/lib/playfair/charts/shared/interaction/useChartHighlight';
import { CHART_MUTED_FOREGROUND_VAR } from '@/lib/playfair/charts/theme/chartThemeTokens';
import { stackedBarTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/stackedBarTooltipPreset';
import { CHART_BENEFIT_COLOR } from '@/lib/playfair/legend/panel/chartLegendColors';
import { ChartLegendSegmentItems } from '@/lib/playfair/legend/panel/ChartLegendSegmentItems';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import { NATIONAL_PROFILE_ERROR } from '@/pages/national/shared/profile/profileBlockTitle';

/** Residual after adaptation — muted so the benefit segment reads as the accent. */
const ADAPTED_SEGMENT_COLOR = CHART_MUTED_FOREGROUND_VAR;
/** Avoided benefit — Tableau green (`CHART_BENEFIT_COLOR`). */
const AVOIDED_SEGMENT_COLOR = CHART_BENEFIT_COLOR;

export type PlaceStackedBenefitsRow = {
  id: string;
  axisLabel: string;
  adapted: number | null;
  avoided: number | null;
};

export type PlaceStackedBenefitsSlot = {
  id: string;
  axisLabel: string;
};

type PlaceStackedBenefitsChartProps = {
  title: string;
  subtitle: string;
  rows: readonly PlaceStackedBenefitsRow[];
  pendingSlots: readonly PlaceStackedBenefitsSlot[];
  busy: boolean;
  error: boolean;
  emptyMessage: string;
  adaptedLabel: string;
  avoidedLabel: string;
  /** Size-legend unit, such as `USD/year`. */
  sizeLabel: string;
  /**
   * Tooltip name for the segment sum. Not `totalLabel` on the bar item —
   * that string replaces the number at the end of the bar.
   */
  sumLabel: string;
  formatBarEnd: (value: number) => string;
  formatTooltipValue: (value: number) => string;
  /**
   * Place-scoped appraisal KPI before the Size / segment legend
   * (Outcomes BCR on Economic, CER on Social).
   */
  figures?: ReactNode;
};

/**
 * Adapted + avoided magnitude stack for one place (country or pinned region).
 * The number at the bar end is the avoided segment, in that segment's color.
 * The hover still names the full bar. Null segment values keep the category
 * tick while the profile fetches. Optional `figures` mounts an appraisal
 * KPI (BCR / CER) in the ChartSection copy column before the legend.
 */
export function PlaceStackedBenefitsChart({
  title,
  subtitle,
  rows,
  pendingSlots,
  busy,
  error,
  emptyMessage,
  adaptedLabel,
  avoidedLabel,
  sizeLabel,
  sumLabel,
  formatBarEnd,
  formatTooltipValue,
  figures,
}: PlaceStackedBenefitsChartProps) {
  const highlight = useChartHighlight();

  const pendingItems = useMemo<StackedBarItem[]>(
    () =>
      pendingSlots.map((slot) => ({
        id: slot.id,
        label: slot.axisLabel,
        segments: [
          {
            id: 'adapted',
            label: adaptedLabel,
            value: null,
            color: ADAPTED_SEGMENT_COLOR,
          },
          {
            id: 'avoided',
            label: avoidedLabel,
            value: null,
            color: AVOIDED_SEGMENT_COLOR,
          },
        ],
      })),
    [adaptedLabel, avoidedLabel, pendingSlots],
  );

  const items = useMemo<StackedBarItem[]>(
    () =>
      rows.map((row) => ({
        id: row.id,
        label: row.axisLabel,
        segments: [
          {
            id: 'adapted',
            label: adaptedLabel,
            value: row.adapted,
            color: ADAPTED_SEGMENT_COLOR,
          },
          {
            id: 'avoided',
            label: avoidedLabel,
            value: row.avoided,
            color: AVOIDED_SEGMENT_COLOR,
          },
        ],
      })),
    [adaptedLabel, avoidedLabel, rows],
  );

  const TooltipContent = useMemo(() => {
    function PlaceStackedBenefitsTooltip({ datum }: ChartTooltipContentProps<StackedBarItem>) {
      return stackedBarTooltipPreset(datum, {
        formatTotal: formatTooltipValue,
        formatSegmentValue: formatTooltipValue,
        totalLabel: sumLabel,
      });
    }
    return PlaceStackedBenefitsTooltip;
  }, [formatTooltipValue, sumLabel]);

  const chartItems = busy ? pendingItems : error ? [] : items;

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={subtitle}
        busy={busy}
        error={error}
        errorDetail={NATIONAL_PROFILE_ERROR}
        figures={figures}
        legend={
          <>
            <ChartLegendSizeItem sizeLabel={sizeLabel} />
            <ChartLegendSegmentItems
              segments={[
                {
                  id: 'adapted',
                  label: adaptedLabel,
                  color: ADAPTED_SEGMENT_COLOR,
                },
                {
                  id: 'avoided',
                  label: avoidedLabel,
                  color: AVOIDED_SEGMENT_COLOR,
                },
              ]}
            />
          </>
        }
      >
        <StackedBarChart
          orientation="horizontal"
          items={chartItems}
          formatEndLabel={(item) => stackedBarSegmentEndLabel(item, 'avoided', formatBarEnd)}
          ariaLabel={title}
          TooltipContent={busy ? undefined : TooltipContent}
          emptyState={error ? '' : emptyMessage}
          {...(busy ? {} : highlight)}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
