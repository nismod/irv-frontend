import type { ComponentType, ReactNode } from 'react';

import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { RiverFloodingDetailPanel } from '@/pages/national/hazard/river-flooding/RiverFloodingDetailPanel';
import { useRiverFloodingFill } from '@/pages/national/hazard/river-flooding/useRiverFloodingFill';
import { TropicalCycloneWindDetailPanel } from '@/pages/national/hazard/tropical-cyclone-wind/TropicalCycloneWindDetailPanel';
import { useTropicalCycloneWindFill } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindFill';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import type { NationalIso3 } from '@/pages/national/nationalIso3';
import { NATIONAL_LAYER_IDS, type NationalLayerId } from '@/pages/national/nationalLayers';
import type { NationalFillSizeDualReadout } from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

/** Overlay layer that paints a choropleth and an opaque pane. */
export type NationalStageLayerId =
  typeof NATIONAL_LAYER_IDS.riverFlooding | typeof NATIONAL_LAYER_IDS.tropicalCycloneWind;

/**
 * Choropleth encoding the stage reads from every overlay fill.
 * `sliceLabel` is the color-legend measure, the default map hover/callout
 * measure, and the typical ranking title. Optional `mapMeasureTitle`
 * replaces `sliceLabel` on hover/callout only.
 */
export type NationalStageFill = {
  data: readonly NationalAdminRow[];
  scale: ContinuousColorScale | null;
  sliceLabel: string;
  mapMeasureTitle?: string;
  sizeLegendLabel: string;
  mapLegendUnit?: string;
  isPercentage?: boolean;
  sizeDualReadout?: NationalFillSizeDualReadout;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

export type NationalStageLayer = {
  id: NationalStageLayerId;
  useFill: (iso3: NationalIso3) => NationalStageFill;
  DetailPanel: ComponentType<{ iso3: NationalIso3 }>;
};

/** Legend, busy, and error for one layer card. */
export type NationalLayerCardChrome = {
  legend?: ReactNode;
  busy?: boolean;
  error?: boolean;
};

/** Card chrome keyed by overlay layer id. */
export type NationalStageCardChrome = Partial<Record<NationalLayerId, NationalLayerCardChrome>>;

/**
 * Overlay layers that paint a map fill and an opaque pane.
 * Grows per drawer bite — Hazard only for now.
 */
export const NATIONAL_STAGE_LAYERS: readonly NationalStageLayer[] = [
  {
    id: NATIONAL_LAYER_IDS.riverFlooding,
    useFill: useRiverFloodingFill,
    DetailPanel: RiverFloodingDetailPanel,
  },
  {
    id: NATIONAL_LAYER_IDS.tropicalCycloneWind,
    useFill: useTropicalCycloneWindFill,
    DetailPanel: TropicalCycloneWindDetailPanel,
  },
];

export type NationalStageFills = Record<NationalStageLayerId, NationalStageFill>;

/**
 * Every overlay fill, same length every render.
 * `NATIONAL_STAGE_LAYERS` is a module constant — hook count cannot change.
 */
export function useNationalStageFills(iso3: NationalIso3): NationalStageFills {
  const fills = {} as NationalStageFills;
  for (const layer of NATIONAL_STAGE_LAYERS) {
    fills[layer.id] = layer.useFill(iso3);
  }
  return fills;
}

export function nationalStageLayerById(id: NationalLayerId | null): NationalStageLayer | undefined {
  if (id == null) {
    return undefined;
  }
  return NATIONAL_STAGE_LAYERS.find((layer) => layer.id === id);
}

export function nationalLayerCardChrome(
  chrome: NationalStageCardChrome,
  id: NationalLayerId,
): NationalLayerCardChrome {
  return chrome[id] ?? {};
}
