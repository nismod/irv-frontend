import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { LorenzCurveChart } from '@/lib/playfair/charts/line/lorenz/LorenzCurveChart';
import { ContinuousLineChartLegend } from '@/lib/playfair/charts/line/shared/ContinuousLineChartLegend';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { StatBlockGrid } from '@/lib/playfair/figure/StatBlockGrid';
import { StatCell } from '@/lib/playfair/figure/StatCell';

import type { OutcomesScenarioDims } from '@/pages/national/adaptation-outcomes/shared/fetchOutcomes';
import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import { buildOutcomesConcentrationSeries } from '@/pages/national/adaptation-outcomes/shared/outcomesConcentration';
import {
  OUTCOMES_CONCENTRATION_EMPTY,
  OUTCOMES_CONCENTRATION_ERROR,
  OUTCOMES_CONCENTRATION_INFO,
  OUTCOMES_CONCENTRATION_TITLE,
  OUTCOMES_CONCENTRATION_TOOLTIP_X,
  OUTCOMES_CONCENTRATION_TOOLTIP_Y,
  OUTCOMES_CONCENTRATION_X,
  OUTCOMES_CONCENTRATION_Y,
} from '@/pages/national/adaptation-outcomes/shared/outcomesCopy';
import {
  buildOutcomesCiMetricCells,
  outcomesCiMetricPendingCells,
} from '@/pages/national/adaptation-outcomes/shared/outcomesProfile';
import { useOutcomesConcentration } from '@/pages/national/adaptation-outcomes/shared/useOutcomesConcentration';
import { ADMIN_LEVEL_0_LABEL } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalLayerSeriesEnabled } from '@/pages/national/catalogue/nationalLayers';
import { formatConcentrationShareTick } from '@/pages/national/shared/concentration/formatConcentrationShareTick';
import { placeScopeSubtitle } from '@/pages/national/shared/profile/profileBlockTitle';
import {
  NO_DATA_LABEL,
  PROFILE_PENDING_VALUE,
} from '@/pages/national/shared/profile/profileCellLabels';

type OutcomeConcentrationCurveProps = {
  card: OutcomesCardId;
  iso3: NationalIso3;
  /** Flood / relocation scenario dims; dry-proofing omits them. */
  scenario?: OutcomesScenarioDims;
};

/**
 * Country baseline + adapted Lorenz curves for one Outcomes scenario, plus
 * Baseline / Adapted / Change CI in `ChartSection` figures.
 * Always Admin 0 — concentration curves are not published per region. CI
 * scalars come from the concentration endpoint (not the appraisal profile).
 */
export function OutcomeConcentrationCurve({
  card,
  iso3,
  scenario = {},
}: OutcomeConcentrationCurveProps) {
  const seriesEnabled = useNationalLayerSeriesEnabled(card);
  const curve = useOutcomesConcentration(
    card,
    iso3,
    seriesEnabled,
    scenario.urbanisation,
    scenario.designFlood,
  );
  const ciFigures =
    curve.baselineCi == null
      ? null
      : {
          baseline: curve.baselineCi.value,
          adapted: curve.adaptedCi?.value ?? null,
          change: curve.ciChange?.value ?? null,
        };
  const ciPending = curve.isPending && ciFigures == null;
  const ciCells =
    ciFigures == null ? outcomesCiMetricPendingCells() : buildOutcomesCiMetricCells(ciFigures);

  const series = buildOutcomesConcentrationSeries(curve.baselinePoints, curve.adaptedPoints);
  const hasPoints = series.some((entry) => entry.points.length > 0);
  const settledEmpty = !curve.isPending && !curve.isError && !hasPoints;
  const emptyState = settledEmpty
    ? OUTCOMES_CONCENTRATION_EMPTY
    : curve.isPending || curve.isError
      ? ''
      : undefined;

  return (
    <ForegroundPanel aria-label={OUTCOMES_CONCENTRATION_TITLE}>
      <ChartSection
        title={OUTCOMES_CONCENTRATION_TITLE}
        info={OUTCOMES_CONCENTRATION_INFO}
        subtitle={placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], ADMIN_LEVEL_0_LABEL)}
        busy={curve.isPending}
        error={curve.isError}
        errorDetail={OUTCOMES_CONCENTRATION_ERROR}
        figures={
          <StatBlockGrid minCellWidth="6.5rem">
            {ciCells.map((cell) => (
              <StatCell
                key={cell.id}
                label={cell.label}
                info={cell.info}
                value={ciPending ? PROFILE_PENDING_VALUE : (cell.valueText ?? NO_DATA_LABEL)}
              />
            ))}
          </StatBlockGrid>
        }
        legend={
          <ContinuousLineChartLegend
            series={series.map((entry) => ({
              id: entry.id,
              label: entry.label,
              stroke: entry.stroke,
            }))}
            showEqualityLine
          />
        }
      >
        <LorenzCurveChart
          series={hasPoints ? series : []}
          xAxisLabel={OUTCOMES_CONCENTRATION_X}
          yAxisLabel={OUTCOMES_CONCENTRATION_Y}
          formatAxisTick={formatConcentrationShareTick}
          tooltipXLabel={OUTCOMES_CONCENTRATION_TOOLTIP_X}
          tooltipYLabel={OUTCOMES_CONCENTRATION_TOOLTIP_Y}
          emptyState={emptyState}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
