import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { ReturnPeriodCurveChart } from '@/lib/playfair/charts/line/return-period/ReturnPeriodCurveChart';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiskCapitalStockLayerControls } from '@/pages/national/risk/capital-stock/riskCapitalStockAtoms';
import {
  RISK_CAPITAL_STOCK_ANNUAL_SLICE,
  RISK_CAPITAL_STOCK_CURVE_Y_AXIS,
  RISK_CAPITAL_STOCK_TITLE,
} from '@/pages/national/risk/capital-stock/riskCapitalStockCopy';
import { buildRiskCapitalStockReturnPeriodSeries } from '@/pages/national/risk/capital-stock/riskCapitalStockCurve';
import { useRiskCapitalStockLadder } from '@/pages/national/risk/capital-stock/useRiskCapitalStockLadder';
import { capitalStockSectorLabel } from '@/pages/national/shared/controls/capitalStockSectors';
import {
  chartTitleWithRp,
  FLOOD_RETURN_PERIOD_X_TICKS,
  FLOOD_RETURN_PERIOD_YEARS,
  formatReturnPeriodTooltipX,
  nextAllowedReturnPeriodSelection,
  RETURN_PERIOD_AXIS_LABEL,
  returnPeriodLabelFromYear,
  returnPeriodYearNumber,
} from '@/pages/national/shared/controls/returnPeriod';
import { compactUsdFormatter } from '@/pages/national/shared/format/usdFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_RETURN_PERIOD_CURVE_ERROR,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

type RiskCapitalStockCurveBlockProps = {
  iso3: NationalIso3;
};

const CLEAR_TO_AAL = 'average_annual_loss_protected' as const;

/**
 * Return-period curve for the selected sector on the country or pinned unit.
 * Owns its `ForegroundPanel` frame. Title is always capital-stock loss + RP.
 * Subtitle is place + sector (series filter). Selected is the RP year pin;
 * dismiss / re-click clears to AAL (idle Selected shows Average Annual Loss).
 * Marked-year values stay on the tooltip / emphasized tick.
 */
export function RiskCapitalStockCurveBlock({ iso3 }: RiskCapitalStockCurveBlockProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { sector, riskMetric, setRiskMetric } = useRiskCapitalStockLayerControls();

  const ladder = useRiskCapitalStockLadder(iso3, admId, sector, true);
  const data = ladder.data != null && ladder.data.adm_id === admId ? ladder.data : undefined;
  const title = chartTitleWithRp(RISK_CAPITAL_STOCK_TITLE);
  const label = capitalStockSectorLabel(sector);
  const subtitle = chartSubtitle(usePlaceProfileSubtitle(iso3, pin, data?.name), label);
  const isPending = data == null && (ladder.isPending || ladder.isFetching);
  const isError = data == null && ladder.isError;
  const series =
    data != null
      ? buildRiskCapitalStockReturnPeriodSeries(data.return_periods, label)
      : {
          id: 'risk-capital-stock',
          label,
          points: [],
        };
  const emptyState =
    !isPending && !isError && series.points.length === 0 ? NO_DATA_LABEL : undefined;
  const markedYear = returnPeriodYearNumber(riskMetric);
  const selectedLabel = returnPeriodLabelFromYear(markedYear);
  const clearToAal = selectedLabel != null ? () => setRiskMetric(CLEAR_TO_AAL) : undefined;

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
            emptyLabel={RISK_CAPITAL_STOCK_ANNUAL_SLICE}
            onDismiss={clearToAal}
            dismissLabel={`Show ${RISK_CAPITAL_STOCK_ANNUAL_SLICE}`}
          />
        }
      >
        <ReturnPeriodCurveChart
          series={[series]}
          xAxisLabel={RETURN_PERIOD_AXIS_LABEL}
          yAxisLabel={RISK_CAPITAL_STOCK_CURVE_Y_AXIS}
          xTickValues={FLOOD_RETURN_PERIOD_X_TICKS}
          emphasizedX={markedYear}
          onSelect={({ x }) => {
            const next = nextAllowedReturnPeriodSelection(
              riskMetric,
              x,
              FLOOD_RETURN_PERIOD_YEARS,
              CLEAR_TO_AAL,
            );
            if (next != null) {
              setRiskMetric(next);
            }
          }}
          formatTooltipX={formatReturnPeriodTooltipX}
          formatTooltipY={compactUsdFormatter}
          emptyState={emptyState}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
