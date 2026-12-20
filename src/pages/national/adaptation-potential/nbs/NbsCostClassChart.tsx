import { useMemo, type ComponentType } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import { sharedBarValueDomain } from '@/lib/playfair/charts/band/bar/sharedBarValueDomain';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { ChartSubplot } from '@/lib/playfair/charts/shared/ChartSubplot';
import { ChartSubplotStack } from '@/lib/playfair/charts/shared/ChartSubplotStack';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem, ChartHoverProps } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { useChartHighlight } from '@/lib/playfair/charts/shared/interaction/useChartHighlight';
import { barTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/barTooltipPreset';
import { tooltipValueWithCompactUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import {
  IMPLEMENTATION_APPROACH_COLOR,
  implementationApproachLabel,
  type ImplementationApproach,
} from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import type { ShorelineCondition } from '@/pages/national/adaptation-potential/mangroves/mangrovesCopy';
import type {
  NbsLandUseClasses,
  NbsShorelineClasses,
} from '@/pages/national/adaptation-potential/nbs/fetchNbs';
import {
  landUseLabel,
  NBS_LAND_USE_BANDS,
  NBS_SHORELINE_BANDS,
  nbsCostClassChartEmpty,
  nbsCostClassChartTitle,
  nbsCostClassPairLabel,
  nbsSizeLegendLabel,
  shorelineConditionLabel,
} from '@/pages/national/adaptation-potential/nbs/nbsCopy';
import { nbsChartFormatter } from '@/pages/national/adaptation-potential/nbs/nbsFormat';
import {
  buildNbsLandUseCostItems,
  buildNbsShorelineCostItems,
} from '@/pages/national/adaptation-potential/nbs/nbsProfile';
import type { LandUse } from '@/pages/national/adaptation-potential/slope-vegetation/slopeVegetationCopy';
import { NATIONAL_PROFILE_ERROR } from '@/pages/national/shared/profile/profileBlockTitle';
import { isCategoryOptionId } from '@/pages/national/shared/series/nextCategorySelection';

const COST_FORMATTER = nbsChartFormatter('implementation_cost');
const COST_SIZE_LABEL = nbsSizeLegendLabel('implementation_cost');
const formatCostTooltipValue = tooltipValueWithCompactUnit(COST_FORMATTER, COST_SIZE_LABEL);

const LAND_USE_IDS = NBS_LAND_USE_BANDS;
const SHORELINE_IDS = NBS_SHORELINE_BANDS;

function classBandLabel(kind: 'land_use' | 'shoreline', categoryId: string | null): string {
  if (kind === 'land_use') {
    if (categoryId == null) {
      return landUseLabel('total');
    }
    return isCategoryOptionId(categoryId, LAND_USE_IDS) || categoryId === 'total'
      ? landUseLabel(categoryId as LandUse)
      : categoryId;
  }
  if (categoryId == null) {
    return shorelineConditionLabel('total');
  }
  return isCategoryOptionId(categoryId, SHORELINE_IDS) || categoryId === 'total'
    ? shorelineConditionLabel(categoryId as ShorelineCondition)
    : categoryId;
}

type NbsCostClassChartProps = {
  /** ``land_use`` for Slope; ``shoreline`` for Mangroves. */
  kind: 'land_use' | 'shoreline';
  subtitle: string;
  /** Natural regeneration class ladder. Omit while that profile settles. */
  regeneration?: NbsLandUseClasses | NbsShorelineClasses | null;
  /** Native planting class ladder. Omit while that profile settles. */
  planting?: NbsLandUseClasses | NbsShorelineClasses | null;
  busy: boolean;
  error: boolean;
  /**
   * Class band when the map is on a non-total class. Null for All — no bar
   * is selected; Selected still shows All · approach (no dismiss).
   */
  selectedCategory: string | null;
  selectedApproach: ImplementationApproach;
  /** Writes class + approach (metric is already Cost while this chart mounts). */
  onSelect?: (categoryId: string, approach: ImplementationApproach) => void;
  /** Clears class pin to All / Total; keeps the current planting approach. */
  onClassDismiss?: () => void;
};

/**
 * Dual comparison: Implementation Cost by class band under each planting
 * approach. Approaches are subplot titles and bar color
 * (`IMPLEMENTATION_APPROACH_COLOR`); class bands are bar labels. Shared value
 * domain keeps lengths comparable. Approaches are alternatives — never stacked.
 * Class has a real All home: dismiss → All (keep approach). Approach itself is
 * not dismissable. Class ids collide across subplots, so `selectedId` is scoped
 * to the active approach only.
 */
export function NbsCostClassChart({
  kind,
  subtitle,
  regeneration,
  planting,
  busy,
  error,
  selectedCategory,
  selectedApproach,
  onSelect,
  onClassDismiss,
}: NbsCostClassChartProps) {
  const regenerationHighlight = useChartHighlight();
  const plantingHighlight = useChartHighlight();
  const title = nbsCostClassChartTitle(kind);
  const selectedLabel = nbsCostClassPairLabel(
    classBandLabel(kind, selectedCategory),
    selectedApproach,
  );
  const classPinned = selectedCategory != null;
  const selectable = onSelect != null && !busy;
  const categoryIds = kind === 'land_use' ? LAND_USE_IDS : SHORELINE_IDS;

  const regenerationItems = useMemo(
    () =>
      kind === 'land_use'
        ? buildNbsLandUseCostItems(
            regeneration as NbsLandUseClasses | null | undefined,
            IMPLEMENTATION_APPROACH_COLOR.natural_regeneration,
          )
        : buildNbsShorelineCostItems(
            regeneration as NbsShorelineClasses | null | undefined,
            IMPLEMENTATION_APPROACH_COLOR.natural_regeneration,
          ),
    [kind, regeneration],
  );
  const plantingItems = useMemo(
    () =>
      kind === 'land_use'
        ? buildNbsLandUseCostItems(
            planting as NbsLandUseClasses | null | undefined,
            IMPLEMENTATION_APPROACH_COLOR.native_planting,
          )
        : buildNbsShorelineCostItems(
            planting as NbsShorelineClasses | null | undefined,
            IMPLEMENTATION_APPROACH_COLOR.native_planting,
          ),
    [kind, planting],
  );
  const xDomain = useMemo(
    () => sharedBarValueDomain(regenerationItems, plantingItems),
    [regenerationItems, plantingItems],
  );
  const hasBar =
    regenerationItems.some((item) => item.value != null) ||
    plantingItems.some((item) => item.value != null);
  const emptyState = error || busy || hasBar ? '' : nbsCostClassChartEmpty(kind);
  const blankValues = busy || error;
  const regenerationPlot = blankValues
    ? regenerationItems.map((item) => ({ ...item, value: null }))
    : regenerationItems;
  const plantingPlot = blankValues
    ? plantingItems.map((item) => ({ ...item, value: null }))
    : plantingItems;

  const regenerationTooltip = useCostClassTooltip(kind, 'natural_regeneration');
  const plantingTooltip = useCostClassTooltip(kind, 'native_planting');

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={subtitle}
        busy={busy}
        error={error}
        errorDetail={NATIONAL_PROFILE_ERROR}
        legend={<ChartLegendSizeItem sizeLabel={COST_SIZE_LABEL} />}
        selected={
          onSelect != null ? (
            <ChartSelectedCaption
              valueLabel={selectedLabel}
              onDismiss={
                busy || !classPinned || onClassDismiss == null ? undefined : onClassDismiss
              }
              dismissLabel="Show all"
            />
          ) : null
        }
      >
        <ChartSubplotStack>
          <ApproachCostBars
            approach="natural_regeneration"
            items={regenerationPlot}
            xDomain={xDomain}
            chartTitle={title}
            emptyState={emptyState}
            TooltipContent={busy ? undefined : regenerationTooltip}
            highlight={busy ? undefined : regenerationHighlight}
            selectedId={
              onSelect != null && classPinned && selectedApproach === 'natural_regeneration'
                ? selectedCategory
                : null
            }
            onItemSelect={
              selectable
                ? (id) => {
                    if (isCategoryOptionId(id, categoryIds)) {
                      onSelect(id, 'natural_regeneration');
                    }
                  }
                : undefined
            }
          />
          <ApproachCostBars
            approach="native_planting"
            items={plantingPlot}
            xDomain={xDomain}
            chartTitle={title}
            emptyState={emptyState}
            TooltipContent={busy ? undefined : plantingTooltip}
            highlight={busy ? undefined : plantingHighlight}
            selectedId={
              onSelect != null && classPinned && selectedApproach === 'native_planting'
                ? selectedCategory
                : null
            }
            onItemSelect={
              selectable
                ? (id) => {
                    if (isCategoryOptionId(id, categoryIds)) {
                      onSelect(id, 'native_planting');
                    }
                  }
                : undefined
            }
          />
        </ChartSubplotStack>
      </ChartSection>
    </ForegroundPanel>
  );
}

function useCostClassTooltip(
  kind: 'land_use' | 'shoreline',
  approach: ImplementationApproach,
): ComponentType<ChartTooltipContentProps<BarItem>> {
  return useMemo(() => {
    function CostClassTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return barTooltipPreset(
        {
          ...datum,
          label: nbsCostClassPairLabel(classBandLabel(kind, datum.id), approach),
        },
        { formatValue: formatCostTooltipValue },
      );
    }
    return CostClassTooltip;
  }, [kind, approach]);
}

function ApproachCostBars({
  approach,
  items,
  xDomain,
  chartTitle,
  emptyState,
  TooltipContent,
  highlight,
  selectedId = null,
  onItemSelect,
}: {
  approach: ImplementationApproach;
  items: BarItem[];
  xDomain: [number, number];
  chartTitle: string;
  emptyState: string;
  TooltipContent?: ComponentType<ChartTooltipContentProps<BarItem>>;
  highlight?: ChartHoverProps;
  selectedId?: string | null;
  onItemSelect?: (id: string) => void;
}) {
  const title = implementationApproachLabel(approach);
  return (
    <ChartSubplot title={title}>
      <BarChart
        orientation="horizontal"
        items={items}
        xDomain={xDomain}
        formatValue={COST_FORMATTER}
        ariaLabel={`${chartTitle} · ${title}`}
        emptyState={emptyState}
        TooltipContent={TooltipContent}
        {...(highlight ?? {})}
        selectedId={selectedId}
        onItemSelect={onItemSelect}
      />
    </ChartSubplot>
  );
}
