import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { LorenzCurveChart } from '@/lib/playfair/charts/line/lorenz/LorenzCurveChart';
import { ContinuousLineChartLegend } from '@/lib/playfair/charts/line/shared/ContinuousLineChartLegend';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { StatCell } from '@/lib/playfair/figure/StatCell';

import { ADMIN_LEVEL_0_LABEL } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { buildConcentrationCurveSeries } from '@/pages/national/risk/population/riskPopulationConcentration';
import {
  RISK_POPULATION_CONCENTRATION_EMPTY,
  RISK_POPULATION_CONCENTRATION_ERROR,
  RISK_POPULATION_CONCENTRATION_INFO,
  RISK_POPULATION_CONCENTRATION_TITLE,
  RISK_POPULATION_CONCENTRATION_TOOLTIP_X,
  RISK_POPULATION_CONCENTRATION_TOOLTIP_Y,
  RISK_POPULATION_CONCENTRATION_X,
  RISK_POPULATION_CONCENTRATION_Y,
} from '@/pages/national/risk/population/riskPopulationCopy';
import { useRiskPopulationConcentration } from '@/pages/national/risk/population/useRiskPopulationConcentration';
import {
  CONCENTRATION_INDEX_INFO,
  CONCENTRATION_INDEX_LABEL,
} from '@/pages/national/shared/concentration/concentrationCopy';
import { formatConcentrationIndex } from '@/pages/national/shared/concentration/formatConcentrationIndex';
import { formatConcentrationShareTick } from '@/pages/national/shared/concentration/formatConcentrationShareTick';
import { placeScopeSubtitle } from '@/pages/national/shared/profile/profileBlockTitle';
import {
  NO_DATA_LABEL,
  PROFILE_PENDING_VALUE,
} from '@/pages/national/shared/profile/profileCellLabels';

type RiskPopulationConcentrationCurveProps = {
  iso3: NationalIso3;
};

/**
 * Country baseline Lorenz curve plus inline CI (people ranked by wealth).
 * Owns its `ForegroundPanel` frame. Always Admin 0 country-wide — data is
 * independent of pin, group, and risk metric. Detail mosaic mounts this on
 * the wealth layer only; Overview always shows it. The legend stays while
 * the curve is empty: equality diagonal, then the concentration curve.
 * Hover titles the series and labels each share. Title `info` carries the
 * long reading guide. An empty string keeps the unit square with no message
 * while the query is pending or failed; the settled empty message is the
 * overlay.
 */
export function RiskPopulationConcentrationCurve({ iso3 }: RiskPopulationConcentrationCurveProps) {
  const seriesEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.riskPopulation);
  const curve = useRiskPopulationConcentration(iso3, seriesEnabled);
  const isPending = curve.data == null && (curve.isPending || curve.isFetching);
  const isError = curve.data == null && curve.isError;
  const series =
    curve.data != null
      ? buildConcentrationCurveSeries(curve.data.baseline.points)
      : buildConcentrationCurveSeries([]);
  const ciValue = curve.data?.baseline.concentration_index.value;
  const ciText =
    ciValue != null && Number.isFinite(ciValue) ? formatConcentrationIndex(ciValue) : null;
  const settledEmpty = !isPending && !isError && series.points.length === 0;
  const emptyState = settledEmpty
    ? RISK_POPULATION_CONCENTRATION_EMPTY
    : isPending || isError
      ? ''
      : undefined;

  return (
    <ForegroundPanel aria-label={RISK_POPULATION_CONCENTRATION_TITLE}>
      <ChartSection
        title={RISK_POPULATION_CONCENTRATION_TITLE}
        info={RISK_POPULATION_CONCENTRATION_INFO}
        subtitle={placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], ADMIN_LEVEL_0_LABEL)}
        busy={isPending}
        error={isError}
        errorDetail={RISK_POPULATION_CONCENTRATION_ERROR}
        figures={
          <dl className="m-0 w-fit">
            <StatCell
              layout="inline"
              label={CONCENTRATION_INDEX_LABEL}
              info={CONCENTRATION_INDEX_INFO}
              value={isPending ? PROFILE_PENDING_VALUE : (ciText ?? NO_DATA_LABEL)}
            />
          </dl>
        }
        legend={
          <ContinuousLineChartLegend
            series={[
              {
                id: series.id,
                label: series.label,
                stroke: series.stroke,
              },
            ]}
            showEqualityLine
          />
        }
      >
        <LorenzCurveChart
          series={series.points.length === 0 ? [] : [series]}
          xAxisLabel={RISK_POPULATION_CONCENTRATION_X}
          yAxisLabel={RISK_POPULATION_CONCENTRATION_Y}
          formatAxisTick={formatConcentrationShareTick}
          tooltipXLabel={RISK_POPULATION_CONCENTRATION_TOOLTIP_X}
          tooltipYLabel={RISK_POPULATION_CONCENTRATION_TOOLTIP_Y}
          emptyState={emptyState}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
