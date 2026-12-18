import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { ReturnPeriodCurveChart } from '@/lib/playfair/charts/line/return-period/ReturnPeriodCurveChart';
import { ContinuousLineChartLegend } from '@/lib/playfair/charts/line/shared/ContinuousLineChartLegend';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { ContinuousSeriesHoverPayload } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { continuousLineHoverTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/continuousLineHoverTooltipPreset';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { facilityCountFormatter } from '@/pages/national/exposure/facility/facilityFormat';
import { useSocialFacilitiesLayerControls } from '@/pages/national/risk/social-infrastructure/socialFacilitiesAtoms';
import {
  SOCIAL_FACILITIES_COUNT_UNIT,
  SOCIAL_FACILITIES_CURVE_Y_AXIS,
  SOCIAL_FACILITIES_RETURN_PERIOD_CURVE_EMPTY,
  SOCIAL_FACILITIES_RETURN_PERIOD_CURVE_TITLE,
  socialFacilitiesThresholdLabel,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { buildSocialFacilitiesReturnPeriodSeries } from '@/pages/national/risk/social-infrastructure/socialFacilitiesReturnPeriodSeries';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { useSocialFacilitiesCountLadder } from '@/pages/national/risk/social-infrastructure/useSocialFacilitiesCountLadder';
import { facilityTypeLabel, isFacilityType } from '@/pages/national/shared/controls/facilityType';
import {
  FLOOD_RETURN_PERIOD_X_TICKS,
  FLOOD_RETURN_PERIOD_YEARS,
  formatReturnPeriodTooltipX,
  nextAllowedReturnPeriodSelection,
  RETURN_PERIOD_AXIS_LABEL,
  RETURN_PERIOD_LABEL,
  returnPeriodLabelFromYear,
  returnPeriodYearNumber,
} from '@/pages/national/shared/controls/returnPeriod';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_RETURN_PERIOD_CURVE_ERROR,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

/**
 * Damaged healthcare and school facilities across flood years. Mounted on
 * detail only while Metric is Damaged Facility Count (Overview always shows
 * it). Point click writes facility + flood year; tick click is year only;
 * same-year re-click is sticky for the year. Selected is Facility · RP year.
 * Metric control alone leaves count — this curve never flips to EAD.
 */
export function SocialFacilitiesReturnPeriodCurve({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const place = usePlaceProfileSubtitle(iso3, pin);
  const { facilityType, setFacilityType, floodScenario, setFloodScenario } =
    useSocialInfrastructureScenarioControls();
  const { damageThreshold } = useSocialFacilitiesLayerControls();
  const ladder = useSocialFacilitiesCountLadder(iso3, admId, true);
  const series = buildSocialFacilitiesReturnPeriodSeries(ladder.ladders, damageThreshold);
  const hasPoints = series.some((entry) => entry.points.length > 0);
  const emptyState = hasPoints
    ? undefined
    : ladder.isPending || ladder.isError
      ? ''
      : SOCIAL_FACILITIES_RETURN_PERIOD_CURVE_EMPTY;
  const markedYear = returnPeriodYearNumber(floodScenario);
  const subtitle = chartSubtitle(place, socialFacilitiesThresholdLabel(damageThreshold));
  const selectionLabel = `${facilityTypeLabel(facilityType)} · ${returnPeriodLabelFromYear(markedYear)}`;

  return (
    <ForegroundPanel aria-label={SOCIAL_FACILITIES_RETURN_PERIOD_CURVE_TITLE}>
      <ChartSection
        title={SOCIAL_FACILITIES_RETURN_PERIOD_CURVE_TITLE}
        subtitle={subtitle}
        busy={ladder.isPending}
        error={ladder.isError}
        errorDetail={NATIONAL_RETURN_PERIOD_CURVE_ERROR}
        legend={<ContinuousLineChartLegend series={series} selectedId={facilityType} />}
        selected={<ChartSelectedCaption valueLabel={selectionLabel} />}
      >
        <ReturnPeriodCurveChart
          series={hasPoints ? series : []}
          xAxisLabel={RETURN_PERIOD_AXIS_LABEL}
          yAxisLabel={SOCIAL_FACILITIES_CURVE_Y_AXIS}
          xTickValues={FLOOD_RETURN_PERIOD_X_TICKS}
          emphasizedX={markedYear}
          emphasizedSeriesId={facilityType}
          onSelect={({ x, seriesId }) => {
            if (isFacilityType(seriesId)) {
              setFacilityType(seriesId);
            }
            const next = nextAllowedReturnPeriodSelection(
              floodScenario,
              x,
              FLOOD_RETURN_PERIOD_YEARS,
            );
            // Sticky year — off-ladder or same year is a no-op (no EAD escape).
            if (next == null || next === floodScenario) {
              return;
            }
            setFloodScenario(next);
          }}
          formatTooltipX={formatReturnPeriodTooltipX}
          formatTooltipY={tooltipValueWithUnit(
            facilityCountFormatter,
            SOCIAL_FACILITIES_COUNT_UNIT,
          )}
          TooltipContent={FacilitiesCurveTooltip}
          emptyState={emptyState}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}

/** Facility name is the title. Return period and count are the rows. */
function FacilitiesCurveTooltip({ datum }: ChartTooltipContentProps<ContinuousSeriesHoverPayload>) {
  return continuousLineHoverTooltipPreset(datum, {
    formatX: formatReturnPeriodTooltipX,
    formatY: tooltipValueWithUnit(facilityCountFormatter, SOCIAL_FACILITIES_COUNT_UNIT),
    xLabel: RETURN_PERIOD_LABEL,
    yLabel: SOCIAL_FACILITIES_CURVE_Y_AXIS,
  });
}
