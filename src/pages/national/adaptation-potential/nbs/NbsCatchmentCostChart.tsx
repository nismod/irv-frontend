import { useMemo } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { useChartHighlight } from '@/lib/playfair/charts/shared/interaction/useChartHighlight';
import { barTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/barTooltipPreset';
import { tooltipValueWithCompactUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import { implementationApproachLabel } from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import {
  NBS_COST_APPROACH_IDS,
  nbsCatchmentCostApproachChartEmpty,
  nbsCatchmentCostApproachChartTitle,
  nbsSizeLegendLabel,
} from '@/pages/national/adaptation-potential/nbs/nbsCopy';
import { nbsChartFormatter } from '@/pages/national/adaptation-potential/nbs/nbsFormat';
import { buildNbsCatchmentCostApproachItems } from '@/pages/national/adaptation-potential/nbs/nbsProfile';
import { useRiverCatchmentDims } from '@/pages/national/adaptation-potential/nbs/useNbsFill';
import { useNbsProfile } from '@/pages/national/adaptation-potential/nbs/useNbsProfile';
import { useRiverCatchmentRestorationLayerControls } from '@/pages/national/adaptation-potential/river-catchment-restoration/riverCatchmentRestorationAtoms';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { NATIONAL_PROFILE_ERROR } from '@/pages/national/shared/profile/profileBlockTitle';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import { isCategoryOptionId } from '@/pages/national/shared/series/nextCategorySelection';

const COST_FORMATTER = nbsChartFormatter('implementation_cost');
const COST_SIZE_LABEL = nbsSizeLegendLabel('implementation_cost');
const formatCostTooltipValue = tooltipValueWithCompactUnit(COST_FORMATTER, COST_SIZE_LABEL);

/**
 * Catchment Implementation Cost by planting approach — always-on two-bar
 * compare (no class axis). Mount beside the five-cell scoreboard; click sets
 * Cost + approach. Selected shows the approach while Metric is Cost (sticky,
 * no dismiss — no All approach). While Metric is Area / Bio / Carbon, Selected
 * stays mounted as None so the caption line does not jump. Slope / Mangroves
 * use dual approach subplots with class bars instead.
 */
export function NbsCatchmentCostChart({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const dims = useRiverCatchmentDims();
  const { setMetric, setApproach } = useRiverCatchmentRestorationLayerControls();
  const profile = useNbsProfile(
    NATIONAL_LAYER_IDS.riverCatchmentRestoration,
    iso3,
    admId,
    dims,
    true,
  );
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const isError = data == null && profile.isError;
  const busy = data == null && !isError;
  const highlight = useChartHighlight();
  const title = nbsCatchmentCostApproachChartTitle();
  const subtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const onCost = dims.metric === 'implementation_cost';
  const approach = dims.approach ?? 'natural_regeneration';

  const items = buildNbsCatchmentCostApproachItems(data?.scoreboard);
  const hasBar = items.some((item) => item.value != null);
  const emptyState = isError || busy || hasBar ? '' : nbsCatchmentCostApproachChartEmpty();

  const onItemSelect = (id: string) => {
    if (!isCategoryOptionId(id, NBS_COST_APPROACH_IDS)) {
      return;
    }
    // Sticky when already on this Cost encoding — no toggle-off.
    if (onCost && id === approach) {
      return;
    }
    setApproach(id);
    setMetric('implementation_cost');
  };

  const TooltipContent = useMemo(() => {
    function CatchmentCostTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return barTooltipPreset(datum, {
        formatValue: formatCostTooltipValue,
      });
    }
    return CatchmentCostTooltip;
  }, []);

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={subtitle}
        error={isError}
        errorDetail={NATIONAL_PROFILE_ERROR}
        legend={<ChartLegendSizeItem sizeLabel={COST_SIZE_LABEL} />}
        selected={
          <ChartSelectedCaption
            valueLabel={onCost ? implementationApproachLabel(approach) : undefined}
          />
        }
      >
        <BarChart
          orientation="horizontal"
          items={items}
          formatValue={COST_FORMATTER}
          ariaLabel={title}
          emptyState={emptyState}
          TooltipContent={busy ? undefined : TooltipContent}
          {...(busy ? {} : highlight)}
          selectedId={onCost ? approach : null}
          onItemSelect={busy ? undefined : onItemSelect}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
