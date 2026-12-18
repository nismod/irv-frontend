import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { ReturnPeriodCurveChart } from '@/lib/playfair/charts/line/return-period/ReturnPeriodCurveChart';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiskPopulationLayerControls } from '@/pages/national/risk/population/riskPopulationAtoms';
import {
  RISK_POPULATION_ANNUAL_SLICE,
  RISK_POPULATION_PEOPLE_EXPOSED_LABEL,
  RISK_POPULATION_PEOPLE_UNIT,
  RISK_POPULATION_RETURN_PERIOD_CURVE_TITLE,
  riskPopulationActiveGroup,
  riskPopulationGroupLabel,
} from '@/pages/national/risk/population/riskPopulationCopy';
import { buildRiskPopulationReturnPeriodSeries } from '@/pages/national/risk/population/riskPopulationCurve';
import { useRiskPopulationLadder } from '@/pages/national/risk/population/useRiskPopulationLadder';
import {
  FLOOD_RETURN_PERIOD_X_TICKS,
  FLOOD_RETURN_PERIOD_YEARS,
  formatReturnPeriodTooltipX,
  nextAllowedReturnPeriodSelection,
  RETURN_PERIOD_AXIS_LABEL,
  returnPeriodLabelFromYear,
  returnPeriodYearNumber,
} from '@/pages/national/shared/controls/returnPeriod';
import { peopleCountFormatter } from '@/pages/national/shared/format/peopleFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_RETURN_PERIOD_CURVE_ERROR,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

type RiskPopulationCurveBlockProps = {
  iso3: NationalIso3;
};

const CLEAR_TO_AAE = 'average_annual_exposure_protected' as const;

/**
 * Return-period curve for the selected group on the country or pinned unit.
 * Owns its `ForegroundPanel` frame. Switching RP10 to RP50 does not refetch.
 * Subtitle is place + group (series filter). Selected is the RP year pin;
 * dismiss / re-click clears to AAE (idle Selected shows Average Annual
 * Exposure). Marked-year values stay on the tooltip / emphasized tick.
 */
export function RiskPopulationCurveBlock({ iso3 }: RiskPopulationCurveBlockProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { populationLayer, wealthGroup, populationGroup, riskMetric, setRiskMetric } =
    useRiskPopulationLayerControls();
  const group = riskPopulationActiveGroup(populationLayer, wealthGroup, populationGroup);

  const ladder = useRiskPopulationLadder(iso3, admId, populationLayer, group, true);
  const data = ladder.data != null && ladder.data.adm_id === admId ? ladder.data : undefined;
  const title = RISK_POPULATION_RETURN_PERIOD_CURVE_TITLE;
  const label = riskPopulationGroupLabel(populationLayer, group);
  const subtitle = chartSubtitle(usePlaceProfileSubtitle(iso3, pin, data?.name), label);
  const isPending = data == null && (ladder.isPending || ladder.isFetching);
  const isError = data == null && ladder.isError;
  const series =
    data != null
      ? buildRiskPopulationReturnPeriodSeries(data.return_periods, label)
      : {
          id: 'risk-population',
          label,
          points: [],
        };
  const emptyState =
    !isPending && !isError && series.points.length === 0 ? NO_DATA_LABEL : undefined;
  const markedYear = returnPeriodYearNumber(riskMetric);
  const selectedLabel = returnPeriodLabelFromYear(markedYear);
  const clearToAae = selectedLabel != null ? () => setRiskMetric(CLEAR_TO_AAE) : undefined;

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={subtitle}
        busy={isPending}
        error={isError}
        errorDetail={NATIONAL_RETURN_PERIOD_CURVE_ERROR}
        selected={
          <ChartSelectedCaption
            valueLabel={selectedLabel}
            emptyLabel={RISK_POPULATION_ANNUAL_SLICE}
            onDismiss={clearToAae}
            dismissLabel={`Show ${RISK_POPULATION_ANNUAL_SLICE}`}
          />
        }
      >
        <ReturnPeriodCurveChart
          series={[series]}
          xAxisLabel={RETURN_PERIOD_AXIS_LABEL}
          yAxisLabel={RISK_POPULATION_PEOPLE_EXPOSED_LABEL}
          xTickValues={FLOOD_RETURN_PERIOD_X_TICKS}
          emphasizedX={markedYear}
          onSelect={({ x }) => {
            const next = nextAllowedReturnPeriodSelection(
              riskMetric,
              x,
              FLOOD_RETURN_PERIOD_YEARS,
              CLEAR_TO_AAE,
            );
            if (next != null) {
              setRiskMetric(next);
            }
          }}
          formatTooltipX={formatReturnPeriodTooltipX}
          formatTooltipY={tooltipValueWithUnit(peopleCountFormatter, RISK_POPULATION_PEOPLE_UNIT)}
          emptyState={emptyState}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
