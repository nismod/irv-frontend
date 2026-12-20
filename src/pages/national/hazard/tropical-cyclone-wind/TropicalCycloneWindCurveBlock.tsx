import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { ReturnPeriodCurveChart } from '@/lib/playfair/charts/line/return-period/ReturnPeriodCurveChart';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useTropicalCycloneWindLayerControls } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindAtoms';
import {
  TROPICAL_CYCLONE_WIND_EXPOSED_AREA_TITLE,
  TROPICAL_CYCLONE_WIND_RETURN_PERIOD_CURVE_TITLE,
  tropicalCycloneWindCurveAxisLabel,
  tropicalCycloneWindSliceUnit,
  windThresholdLabel,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { buildTropicalCycloneWindReturnPeriodSeries } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCurve';
import { tropicalCycloneWindValueFormatter } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindFormat';
import { useTropicalCycloneWindLadder } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindLadder';
import {
  formatReturnPeriodTooltipX,
  nextAllowedReturnPeriodSelection,
  RETURN_PERIOD_AXIS_LABEL,
  returnPeriodLabel,
  returnPeriodYearNumber,
  WIND_RETURN_PERIOD_X_TICKS,
  WIND_RETURN_PERIOD_YEARS,
} from '@/pages/national/shared/controls/returnPeriod';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_RETURN_PERIOD_CURVE_ERROR,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

type TropicalCycloneWindCurveBlockProps = {
  iso3: NationalIso3;
};

/**
 * Return-period curve for the active threshold × mode on the country or pin.
 * Fed only by the ladder endpoint — not the choropleth series.
 * Title is always exposed area + RP. Subtitle is place + wind threshold
 * (series filter — not chosen on this plot). Selected is the session RP year
 * (always-on; no AAE dismiss). Y-axis is sentence-case Exposed area + unit.
 * Clicking a year writes the session return period, including from the overview.
 */
export function TropicalCycloneWindCurveBlock({ iso3 }: TropicalCycloneWindCurveBlockProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { threshold, displayMode, returnPeriod, setReturnPeriod } =
    useTropicalCycloneWindLayerControls();

  const ladder = useTropicalCycloneWindLadder(iso3, admId, threshold, displayMode, true);
  const data = ladder.data != null && ladder.data.adm_id === admId ? ladder.data : undefined;
  const title = TROPICAL_CYCLONE_WIND_RETURN_PERIOD_CURVE_TITLE;
  const place = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const subtitle = chartSubtitle(place, windThresholdLabel(threshold));
  const isPending = data == null && (ladder.isPending || ladder.isFetching);
  const isError = data == null && ladder.isError;

  const series =
    data != null
      ? buildTropicalCycloneWindReturnPeriodSeries(data.return_periods)
      : {
          id: 'tropical-cyclone-wind',
          label: TROPICAL_CYCLONE_WIND_EXPOSED_AREA_TITLE,
          points: [],
        };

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
          yAxisLabel={tropicalCycloneWindCurveAxisLabel(displayMode)}
          xTickValues={WIND_RETURN_PERIOD_X_TICKS}
          emphasizedX={returnPeriodYearNumber(returnPeriod)}
          onSelect={({ x }) => {
            const next = nextAllowedReturnPeriodSelection(
              returnPeriod,
              x,
              WIND_RETURN_PERIOD_YEARS,
            );
            if (next != null) {
              setReturnPeriod(next);
            }
          }}
          formatTooltipX={formatReturnPeriodTooltipX}
          formatTooltipY={tooltipValueWithUnit(
            tropicalCycloneWindValueFormatter(displayMode),
            tropicalCycloneWindSliceUnit(displayMode),
          )}
          emptyState={emptyState}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
