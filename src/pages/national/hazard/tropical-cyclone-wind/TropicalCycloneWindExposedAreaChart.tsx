import { useMemo } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';
import { rankedBarPercentAxis } from '@/lib/playfair/charts/band/bar/rankedBarPercentScale';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { useChartHighlight } from '@/lib/playfair/charts/shared/interaction/useChartHighlight';
import { shareOfTotalPercent } from '@/lib/playfair/charts/shared/shareOfTotal';
import { barTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/barTooltipPreset';
import { tooltipValueWithCompactUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { chartSegmentColorForId } from '@/lib/playfair/legend/panel/chartLegendColors';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { TropicalCycloneWindProfileResponse } from '@/pages/national/hazard/tropical-cyclone-wind/fetchTropicalCycloneWind';
import { useTropicalCycloneWindLayerControls } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindAtoms';
import { buildTropicalCycloneWindThresholdItems } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindBarItems';
import {
  tropicalCycloneWindSizeLegendLabel,
  WIND_BAND_OPTIONS,
  WIND_CATEGORY_CHART_TITLE,
  WIND_THRESHOLD_CHART_TITLE,
  WIND_THRESHOLD_OPTIONS,
  windThresholdLabel,
  type WindBand,
  type WindDisplayMode,
  type WindThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import {
  WIND_BAND_LADDER,
  windBandsForThreshold,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindExclusiveBands';
import { tropicalCycloneWindValueFormatter } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindFormat';
import { useTropicalCycloneWindProfile } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindProfile';
import {
  compositionCenterTotal,
  CompositionDoughnutCenter,
} from '@/pages/national/shared/composition/CompositionDoughnutCenter';
import {
  PlaceCompositionChart,
  type PlaceCompositionRow,
  type PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { useCompositionMarkState } from '@/pages/national/shared/composition/useCompositionMarkState';
import { returnPeriodLabel } from '@/pages/national/shared/controls/returnPeriod';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_PROFILE_ERROR,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { PROFILE_PENDING_VALUE } from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import {
  isCategoryOptionId,
  nextCategorySelection,
} from '@/pages/national/shared/series/nextCategorySelection';

const WIND_THRESHOLD_IDS = WIND_THRESHOLD_OPTIONS.map(
  (option) => option.value,
) as readonly WindThreshold[];

const WIND_BAND_LABEL_BY_ID = new Map(WIND_BAND_OPTIONS.map(({ value, label }) => [value, label]));

export type TropicalCycloneWindExposedAreaSeries = 'threshold' | 'category';

type TropicalCycloneWindExposedAreaChartProps = {
  iso3: NationalIso3;
  /**
   * `threshold` — cumulative nested thresholds; click sets the map control.
   * `category` — exclusive breakdown of the selected threshold (same scope as
   * ranking Mix); Share/Compare readout only.
   */
  series: TropicalCycloneWindExposedAreaSeries;
};

type WindPlaceProfileBind = {
  data: TropicalCycloneWindProfileResponse | undefined;
  subtitle: string;
  /**
   * True while the pin/mode gate has no coherent payload and the query is not
   * in error — hold null-value slots; do not treat as settled empty.
   */
  busy: boolean;
  isError: boolean;
  displayMode: WindDisplayMode;
  formatValue: (n: number) => string;
};

/**
 * Shared profile gate for threshold and category place charts — same RP ×
 * display mode and place (country or pin).
 */
function useWindPlaceProfileBind(iso3: NationalIso3): WindPlaceProfileBind {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { returnPeriod, displayMode } = useTropicalCycloneWindLayerControls();
  const profile = useTropicalCycloneWindProfile(iso3, admId, returnPeriod, displayMode, true);
  const data =
    profile.data != null &&
    profile.data.adm_id === admId &&
    profile.data.return_period_years === returnPeriod &&
    profile.data.display_mode === displayMode
      ? profile.data
      : undefined;
  const isError = data == null && profile.isError;

  return {
    data,
    subtitle: chartSubtitle(
      usePlaceProfileSubtitle(iso3, pin, data?.name),
      returnPeriodLabel(returnPeriod),
    ),
    // Pin changes clear gated data; keep the plot busy until the new payload
    // matches — not a settled-empty swap that remounts ChartViewport.
    busy: data == null && !isError,
    isError,
    displayMode,
    formatValue: tropicalCycloneWindValueFormatter(displayMode),
  };
}

/**
 * Exclusive bands that compose `threshold`, Tableau colours aligned with Mix.
 * `barPercentage`: Compare bars use admin-% amounts on a 0–100 axis
 * (`share` = amount). Otherwise `share` is composition of the selected
 * threshold (Share wedges + Absolute Compare bars).
 */
function buildCategoryCompositionRows(
  data: TropicalCycloneWindProfileResponse | undefined,
  barPercentage: boolean,
  threshold: WindThreshold,
  bands: readonly WindBand[],
): PlaceCompositionRow[] {
  if (data == null) {
    return [];
  }
  const whole = data.thresholds[threshold].value;
  return bands.map((band) => {
    const label = WIND_BAND_LABEL_BY_ID.get(band) ?? band;
    const amount = data.bands[band].value;
    return {
      id: band,
      axisLabel: label,
      tooltipLabel: label,
      value: amount,
      share: barPercentage ? amount : shareOfTotalPercent(amount, whole),
      color: chartSegmentColorForId(band, WIND_BAND_LADDER),
    };
  });
}

function categoryPendingSlots(bands: readonly WindBand[]): PlaceCompositionSlot[] {
  return bands.map((band) => ({
    id: band,
    axisLabel: WIND_BAND_LABEL_BY_ID.get(band) ?? band,
  }));
}

const WIND_THRESHOLD_HOME: WindThreshold = 'tropical_storm_plus';

/**
 * Place exposed-area chart for Tropical Cyclone Wind at the selected RP.
 * `threshold` is cumulative bars (map control; Tropical Storm+ is home) and
 * follows Display Mode. `category` is the exclusive breakdown of the selected
 * threshold (same scope as ranking Mix) — Share by default stays Absolute
 * (km²); Display Mode Absolute/% only affects Compare bars. Wedges never call
 * `setThreshold`.
 */
export function TropicalCycloneWindExposedAreaChart({
  iso3,
  series,
}: TropicalCycloneWindExposedAreaChartProps) {
  if (series === 'category') {
    return <WindCategoryExposedAreaChart iso3={iso3} />;
  }
  return <WindThresholdExposedAreaChart iso3={iso3} />;
}

/**
 * Cumulative threshold bars. Fixed ladder holds the plot while the profile
 * gate is busy (null ticks, no header spinner) — never unmount for cold paint.
 */
function WindThresholdExposedAreaChart({ iso3 }: { iso3: NationalIso3 }) {
  const { threshold, setThreshold } = useTropicalCycloneWindLayerControls();
  const { data, subtitle, busy, isError, displayMode, formatValue } = useWindPlaceProfileBind(iso3);
  const highlight = useChartHighlight();
  const isPercentage = displayMode === 'percentage';
  const title = WIND_THRESHOLD_CHART_TITLE;

  // Always a real threshold — TS+ is home, not an empty pin. Dismiss / re-click
  // snap to TS+; Selected keeps the label and only shows X off home.
  const selectedId = threshold;
  const offHome = threshold !== WIND_THRESHOLD_HOME;
  const clearToHome = () => setThreshold(WIND_THRESHOLD_HOME);
  const onItemSelect = (id: string) => {
    if (!isCategoryOptionId(id, WIND_THRESHOLD_IDS)) {
      return;
    }
    setThreshold(nextCategorySelection(threshold, id, WIND_THRESHOLD_HOME));
  };

  const TooltipContent = useMemo(() => {
    const formatTooltipValue = tooltipValueWithCompactUnit(
      formatValue,
      tropicalCycloneWindSizeLegendLabel(displayMode),
    );
    function WindThresholdTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return barTooltipPreset(datum, { formatValue: formatTooltipValue });
    }
    return WindThresholdTooltip;
  }, [displayMode, formatValue]);

  // Fixed ladder — null ticks while busy/error; never unmount the plot.
  // Structure holds itself, so ChartSection does not take a header spinner.
  const items = buildTropicalCycloneWindThresholdItems(data?.thresholds);

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={subtitle}
        error={isError}
        errorDetail={NATIONAL_PROFILE_ERROR}
        legend={<ChartLegendSizeItem sizeLabel={tropicalCycloneWindSizeLegendLabel(displayMode)} />}
        selected={
          <ChartSelectedCaption
            valueLabel={windThresholdLabel(threshold)}
            onDismiss={busy || !offHome ? undefined : clearToHome}
            dismissLabel="Show Tropical Storm+"
          />
        }
      >
        <BarChart
          orientation="horizontal"
          items={items}
          formatValue={formatValue}
          {...rankedBarPercentAxis(isPercentage)}
          ariaLabel={title}
          TooltipContent={busy ? undefined : TooltipContent}
          {...(busy ? {} : highlight)}
          selectedId={selectedId}
          onItemSelect={busy ? undefined : onItemSelect}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}

/**
 * Share stays Absolute (km²) regardless of Display Mode.
 * Percentage only affects Compare bars — same gate as other composition charts.
 * Pending slots hold paint order while the profile gate is busy.
 */
function WindCategoryExposedAreaChart({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { returnPeriod, displayMode, threshold } = useTropicalCycloneWindLayerControls();
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState();
  // Share ignores Display Mode — always paint km².
  const chartDisplayMode: WindDisplayMode = showBars ? displayMode : 'area';
  const isPercentage = showBars && displayMode === 'percentage';
  const profile = useTropicalCycloneWindProfile(iso3, admId, returnPeriod, chartDisplayMode, true);
  const data =
    profile.data != null &&
    profile.data.adm_id === admId &&
    profile.data.return_period_years === returnPeriod &&
    profile.data.display_mode === chartDisplayMode
      ? profile.data
      : undefined;
  const isError = data == null && profile.isError;
  // Hold pendingSlots while the gate has no payload — avoid settled-empty remount.
  const busy = data == null && !isError;
  const formatValue = tropicalCycloneWindValueFormatter(chartDisplayMode);
  const sizeLabel = tropicalCycloneWindSizeLegendLabel(chartDisplayMode);
  const title = WIND_CATEGORY_CHART_TITLE;
  const mixBands = windBandsForThreshold(threshold);
  const thresholdWhole = data?.thresholds[threshold].value ?? null;
  const rows = isError ? [] : buildCategoryCompositionRows(data, isPercentage, threshold, mixBands);
  const categorySubtitle = chartSubtitle(
    usePlaceProfileSubtitle(iso3, pin, data?.name),
    returnPeriodLabel(returnPeriod),
    windThresholdLabel(threshold),
  );

  const centerValue =
    busy || isError
      ? PROFILE_PENDING_VALUE
      : compositionCenterTotal(thresholdWhole, rows, formatValue, PROFILE_PENDING_VALUE);

  return (
    <PlaceCompositionChart
      title={title}
      subtitle={categorySubtitle}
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
        <CompositionDoughnutCenter label={windThresholdLabel(threshold)} value={centerValue} />
      }
      rows={rows}
      pendingSlots={categoryPendingSlots(mixBands)}
      busy={busy}
      error={isError}
      isPercentage={isPercentage}
      sizeLabel={sizeLabel}
      emptyMessage=""
      formatBarEnd={formatValue}
      formatTooltipValue={tooltipValueWithCompactUnit(formatValue, sizeLabel)}
    />
  );
}
