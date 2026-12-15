import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { shareOfTotalPercent } from '@/lib/playfair/charts/shared/shareOfTotal';

import {
  adaptationMetricChartTitle,
  type AdaptationMetric,
} from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import {
  IMPLEMENTATION_APPROACH_COLOR,
  implementationApproachLabel,
  type ImplementationApproach,
} from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import type {
  NbsLandUseClasses,
  NbsScoreboard,
  NbsShorelineClasses,
} from '@/pages/national/adaptation-potential/nbs/fetchNbs';
import {
  landUseLabel,
  NBS_COST_APPROACH_IDS,
  NBS_LAND_USE_BANDS,
  NBS_SHORELINE_BANDS,
  shorelineConditionLabel,
} from '@/pages/national/adaptation-potential/nbs/nbsCopy';
import {
  nbsProfileFormatter,
  TONNES_LABEL,
} from '@/pages/national/adaptation-potential/nbs/nbsFormat';
import type {
  PlaceCompositionRow,
  PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { KM2_LABEL } from '@/pages/national/shared/format/km2Format';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

export type NbsProfileCell = {
  id: string;
  label: string;
  /** Formatted figure, or null when the fact is missing. `$` stays in this string. */
  valueText: string | null;
  /**
   * Word unit beside the figure. Omit when `$` is already in `valueText`.
   * The block hides this noun when `valueText` is null.
   */
  unit?: string;
};

/**
 * Noun beside the figure. Cost keeps `$` in the number; biodiversity is
 * dimensionless (no noun) — same as RWI profile cells.
 */
function nbsWordUnit(metric: AdaptationMetric): string | undefined {
  switch (metric) {
    case 'opportunity_area':
      return KM2_LABEL;
    case 'biodiversity_benefit':
      return undefined;
    case 'carbon_benefit':
      return TONNES_LABEL;
    case 'implementation_cost':
      return undefined;
  }
}

function formatFact(metric: AdaptationMetric, fact: MetricFact | null | undefined): string | null {
  const amount = barMarkValue(fact?.value);
  return amount == null ? null : nbsProfileFormatter(metric)(amount);
}

/** Scoreboard name for one planting cost. The approach control stays the short name. */
function nbsCostCellLabel(approach: ImplementationApproach): string {
  return `${implementationApproachLabel(approach)} Cost`;
}

/**
 * All five quantities for the class in the stat subtitle.
 * Order pairs peers in the two-column scoreboard: costs (1–2), benefits (3–4),
 * then Area alone (5). Cell ids match the measure, or the planting approach
 * for cost cells. The block semibolds the measure on the map.
 */
export function buildNbsScoreboardCells(scoreboard: NbsScoreboard): NbsProfileCell[] {
  return [
    {
      id: 'natural_regeneration',
      label: nbsCostCellLabel('natural_regeneration'),
      valueText: formatFact('implementation_cost', scoreboard.natural_regeneration),
    },
    {
      id: 'native_planting',
      label: nbsCostCellLabel('native_planting'),
      valueText: formatFact('implementation_cost', scoreboard.native_planting),
    },
    {
      id: 'biodiversity_benefit',
      label: adaptationMetricChartTitle('biodiversity_benefit'),
      valueText: formatFact('biodiversity_benefit', scoreboard.biodiversity_benefit),
      unit: nbsWordUnit('biodiversity_benefit'),
    },
    {
      id: 'carbon_benefit',
      label: adaptationMetricChartTitle('carbon_benefit'),
      valueText: formatFact('carbon_benefit', scoreboard.carbon_benefit),
      unit: nbsWordUnit('carbon_benefit'),
    },
    {
      id: 'opportunity_area',
      label: adaptationMetricChartTitle('opportunity_area'),
      valueText: formatFact('opportunity_area', scoreboard.opportunity_area),
      unit: nbsWordUnit('opportunity_area'),
    },
  ];
}

/** Empty labels while the profile loads — same five cells. */
export function nbsScoreboardPendingCells(): NbsProfileCell[] {
  return buildNbsScoreboardCells({
    opportunity_area: { value: null },
    natural_regeneration: { value: null },
    native_planting: { value: null },
    biodiversity_benefit: { value: null },
    carbon_benefit: { value: null },
  });
}

/**
 * Share of the published total. Biodiversity is a weighted index, so its
 * bars compare classes and do not claim a share of All.
 */
function nbsClassShare(
  metric: AdaptationMetric,
  value: number,
  total: number | null,
): number | null {
  if (metric === 'biodiversity_benefit') {
    return null;
  }
  return shareOfTotalPercent(value, total);
}

/**
 * Non-total land-use bars for a non-cost measure on the map. Area and carbon
 * share the published total. Biodiversity omits that share. A null slice is
 * omitted. A null total drops every share. Zero stays a bar.
 */
export function buildNbsLandUseClassRows(
  classes: NbsLandUseClasses,
  metric: AdaptationMetric,
): PlaceCompositionRow[] {
  const total = barMarkValue(classes.total.value);
  const rows: PlaceCompositionRow[] = [];

  for (const landUse of NBS_LAND_USE_BANDS) {
    const value = barMarkValue(classes[landUse].value);
    if (value == null) {
      continue;
    }
    const label = landUseLabel(landUse);
    rows.push({
      id: landUse,
      axisLabel: label,
      tooltipLabel: label,
      value,
      share: nbsClassShare(metric, value, total),
    });
  }

  return rows;
}

export function nbsLandUsePendingSlots(): PlaceCompositionSlot[] {
  return NBS_LAND_USE_BANDS.map((landUse) => ({
    id: landUse,
    axisLabel: landUseLabel(landUse),
  }));
}

/**
 * Non-total shoreline bars for a non-cost measure. Same share rules as land use.
 */
export function buildNbsShorelineClassRows(
  classes: NbsShorelineClasses,
  metric: AdaptationMetric,
): PlaceCompositionRow[] {
  const total = barMarkValue(classes.total.value);
  const rows: PlaceCompositionRow[] = [];

  for (const shoreline of NBS_SHORELINE_BANDS) {
    const value = barMarkValue(classes[shoreline].value);
    if (value == null) {
      continue;
    }
    const label = shorelineConditionLabel(shoreline);
    rows.push({
      id: shoreline,
      axisLabel: label,
      tooltipLabel: label,
      value,
      share: nbsClassShare(metric, value, total),
    });
  }

  return rows;
}

export function nbsShorelinePendingSlots(): PlaceCompositionSlot[] {
  return NBS_SHORELINE_BANDS.map((shoreline) => ({
    id: shoreline,
    axisLabel: shorelineConditionLabel(shoreline),
  }));
}

/**
 * Land-use class bars for one planting approach (Implementation Cost).
 * Class bands are bar categories; `color` is the approach peer fill.
 * Magnitudes, not shares of one total. Omit `classes` for labelled null rows
 * while the profile fetches.
 */
export function buildNbsLandUseCostItems(
  classes: NbsLandUseClasses | undefined | null,
  color: string,
): BarItem[] {
  return NBS_LAND_USE_BANDS.map((landUse) => ({
    id: landUse,
    label: landUseLabel(landUse),
    value: barMarkValue(classes?.[landUse]?.value),
    color,
  }));
}

/**
 * Shoreline class bars for one planting approach (Implementation Cost).
 * Same rules as land-use cost items.
 */
export function buildNbsShorelineCostItems(
  classes: NbsShorelineClasses | undefined | null,
  color: string,
): BarItem[] {
  return NBS_SHORELINE_BANDS.map((shoreline) => ({
    id: shoreline,
    label: shorelineConditionLabel(shoreline),
    value: barMarkValue(classes?.[shoreline]?.value),
    color,
  }));
}

/**
 * Catchment Implementation Cost by planting approach (two bars).
 * Approaches are alternatives — not parts of a sum. Omit `scoreboard` for
 * labelled null rows while the place gate is busy (fixed-ladder hold).
 */
export function buildNbsCatchmentCostApproachItems(scoreboard?: NbsScoreboard | null): BarItem[] {
  return NBS_COST_APPROACH_IDS.map((approach) => ({
    id: approach,
    label: implementationApproachLabel(approach),
    value: barMarkValue(scoreboard?.[approach]?.value),
    color: IMPLEMENTATION_APPROACH_COLOR[approach],
  }));
}
