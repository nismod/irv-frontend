import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { ReturnPeriodCurveChart } from '@/lib/playfair/charts/line/return-period/ReturnPeriodCurveChart';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiverFloodingLayerControls } from '@/pages/national/hazard/river-flooding/riverFloodingAtoms';
import {
  riverFloodMetricAxisLabel,
  riverFloodSliceLabel,
  riverFloodSliceUnit,
} from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { buildRiverFloodingReturnPeriodSeries } from '@/pages/national/hazard/river-flooding/riverFloodingCurve';
import { riverFloodValueFormatter } from '@/pages/national/hazard/river-flooding/riverFloodingFormat';
import { useRiverFloodingLadder } from '@/pages/national/hazard/river-flooding/useRiverFloodingLadder';
import {
  chartTitleWithRp,
  FLOOD_RETURN_PERIOD_X_TICKS,
  FLOOD_RETURN_PERIOD_YEARS,
  formatReturnPeriodTooltipX,
  nextAllowedReturnPeriodSelection,
  RETURN_PERIOD_AXIS_LABEL,
  returnPeriodLabel,
  returnPeriodYearNumber,
} from '@/pages/national/shared/controls/returnPeriod';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { NATIONAL_RETURN_PERIOD_CURVE_ERROR } from '@/pages/national/shared/profile/profileBlockTitle';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

type RiverFloodingCurveBlockProps = {
  iso3: NationalIso3;
};

/**
 * Return-period curve for the active metric on the country or pinned unit.
 * Fed only by the ladder endpoint — not the choropleth series.
 * Title is measure + RP (`Flooded Area by RP`); subtitle is place only —
 * metric stays off the subtitle. Selected is the session RP year
 * (always-on; no annual dismiss). Y-axis is sentence-case measure + unit.
 * Clicking a year writes the session return period.
 */
export function RiverFloodingCurveBlock({ iso3 }: RiverFloodingCurveBlockProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { metric, returnPeriod, setReturnPeriod } = useRiverFloodingLayerControls();

  const ladder = useRiverFloodingLadder(iso3, admId, metric, true);
  const data = ladder.data != null && ladder.data.adm_id === admId ? ladder.data : undefined;
  const measureLabel = riverFloodSliceLabel(metric);
  const title = chartTitleWithRp(measureLabel);
  const subtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const isPending = data == null && (ladder.isPending || ladder.isFetching);
  const isError = data == null && ladder.isError;

  const series =
    data != null
      ? buildRiverFloodingReturnPeriodSeries(data.return_periods, metric)
      : {
          id: 'river-flooding',
          label: measureLabel,
          points: [],
        };

  // Pending/error use header chrome only — no overlay prose that fights the badge.
  const emptyState =
    !isPending && !isError && series.points.length === 0 ? NO_DATA_LABEL : undefined;

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={subtitle}
        busy={isPending}
        error={isError}
        errorDetail={NATIONAL_RETURN_PERIOD_CURVE_ERROR}
        selected={<ChartSelectedCaption valueLabel={returnPeriodLabel(returnPeriod)} />}
      >
        <ReturnPeriodCurveChart
          series={[series]}
          xAxisLabel={RETURN_PERIOD_AXIS_LABEL}
          yAxisLabel={riverFloodMetricAxisLabel(metric)}
          xTickValues={FLOOD_RETURN_PERIOD_X_TICKS}
          emphasizedX={returnPeriodYearNumber(returnPeriod)}
          onSelect={({ x }) => {
            const next = nextAllowedReturnPeriodSelection(
              returnPeriod,
              x,
              FLOOD_RETURN_PERIOD_YEARS,
            );
            if (next != null) {
              setReturnPeriod(next);
            }
          }}
          formatTooltipX={formatReturnPeriodTooltipX}
          formatTooltipY={tooltipValueWithUnit(
            riverFloodValueFormatter(metric),
            riverFloodSliceUnit(metric),
          )}
          emptyState={emptyState}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
