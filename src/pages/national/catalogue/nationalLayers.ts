import { useCallback } from 'react';

import { createLayersSessionParamDef } from '@/lib/pawehe/session/layersParam';
import {
  createExactlyOnePerFamilyLayerPolicy,
  createMultiSelectLayerPolicy,
} from '@/lib/pawehe/session/layerVisibilityPolicy';
import { useRouteSessionParam } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useVisibleLayers } from '@/lib/pawehe/session/useVisibleLayers';

import {
  NATIONAL_DRAWER_IDS,
  NATIONAL_SCOPE,
  nationalDrawerParam,
  type NationalDrawerId,
} from '@/pages/national/catalogue/nationalDrawers';
import { useNationalFigureMode } from '@/pages/national/shared/profile/nationalFigureScope';

/** Ids for the national layer cards. */
export const NATIONAL_LAYER_IDS = {
  riverFlooding: 'river-flooding',
  tropicalCycloneWind: 'tropical-cyclone-wind',
  population: 'population',
  capitalStock: 'capital-stock',
  roads: 'roads',
  rail: 'rail',
  power: 'power',
  healthcareFacilities: 'healthcare-facilities',
  educationalFacilities: 'educational-facilities',
  relativeWealthIndex: 'relative-wealth-index',
  wealthDistribution: 'wealth-distribution',
  accessibility: 'accessibility',
  riskPopulation: 'risk-population',
  riskCapitalStock: 'risk-capital-stock',
  directDamage: 'direct-damage',
  indirectImpacts: 'indirect-impacts',
  socialFacilities: 'social-facilities',
  riskAccessibility: 'risk-accessibility',
  slopeVegetation: 'slope-vegetation',
  mangroves: 'mangroves',
  riverCatchmentRestoration: 'river-catchment-restoration',
  existingFloodProtection: 'existing-flood-protection',
  riverNetworkContext: 'river-network-context',
  dryProofing: 'dry-proofing',
  floodProtection: 'flood-protection',
  relocation: 'relocation',
} as const;

export type NationalLayerId = (typeof NATIONAL_LAYER_IDS)[keyof typeof NATIONAL_LAYER_IDS];

const NATIONAL_DRAWER_LAYER_FAMILIES: {
  readonly [K in Exclude<NationalDrawerId, 'overview'>]: readonly NationalLayerId[];
} = {
  hazard: [NATIONAL_LAYER_IDS.riverFlooding, NATIONAL_LAYER_IDS.tropicalCycloneWind],
  exposure: [
    NATIONAL_LAYER_IDS.population,
    NATIONAL_LAYER_IDS.capitalStock,
    NATIONAL_LAYER_IDS.roads,
    NATIONAL_LAYER_IDS.rail,
    NATIONAL_LAYER_IDS.power,
    NATIONAL_LAYER_IDS.healthcareFacilities,
    NATIONAL_LAYER_IDS.educationalFacilities,
  ],
  vulnerability: [
    NATIONAL_LAYER_IDS.relativeWealthIndex,
    NATIONAL_LAYER_IDS.wealthDistribution,
    NATIONAL_LAYER_IDS.accessibility,
  ],
  risk: [
    NATIONAL_LAYER_IDS.riskPopulation,
    NATIONAL_LAYER_IDS.riskCapitalStock,
    NATIONAL_LAYER_IDS.directDamage,
    NATIONAL_LAYER_IDS.indirectImpacts,
    NATIONAL_LAYER_IDS.socialFacilities,
    NATIONAL_LAYER_IDS.riskAccessibility,
  ],
  'adaptation-potential': [
    NATIONAL_LAYER_IDS.slopeVegetation,
    NATIONAL_LAYER_IDS.mangroves,
    NATIONAL_LAYER_IDS.riverCatchmentRestoration,
    NATIONAL_LAYER_IDS.existingFloodProtection,
    NATIONAL_LAYER_IDS.riverNetworkContext,
  ],
  'adaptation-outcomes': [
    NATIONAL_LAYER_IDS.dryProofing,
    NATIONAL_LAYER_IDS.floodProtection,
    NATIONAL_LAYER_IDS.relocation,
  ],
};

const NATIONAL_LAYER_FAMILIES = [
  NATIONAL_DRAWER_LAYER_FAMILIES.hazard,
  NATIONAL_DRAWER_LAYER_FAMILIES.exposure,
  NATIONAL_DRAWER_LAYER_FAMILIES.vulnerability,
  NATIONAL_DRAWER_LAYER_FAMILIES.risk,
  NATIONAL_DRAWER_LAYER_FAMILIES['adaptation-potential'],
  NATIONAL_DRAWER_LAYER_FAMILIES['adaptation-outcomes'],
];

const NATIONAL_KNOWN_LAYER_IDS = NATIONAL_LAYER_FAMILIES.flat();

/** Layer ids that belong to one overlay drawer. Overview has none. */
export function nationalLayerFamilyForDrawer(
  drawer: NationalDrawerId,
): readonly NationalLayerId[] | null {
  if (drawer === 'overview') {
    return null;
  }
  return NATIONAL_DRAWER_LAYER_FAMILIES[drawer];
}

/** Card-only ids that cannot paint a choropleth or open a detail pane. */
const NATIONAL_UNPUBLISHED_LAYER_IDS = new Set<string>([NATIONAL_LAYER_IDS.indirectImpacts]);

function dropUnpublishedNationalLayers(layers: readonly string[]): string[] {
  return layers.filter((id) => !NATIONAL_UNPUBLISHED_LAYER_IDS.has(id));
}

/** Overlay drawer that owns this layer card. */
export function nationalDrawerForLayer(
  layerId: NationalLayerId,
): Exclude<NationalDrawerId, 'overview'> {
  for (const drawer of NATIONAL_DRAWER_IDS) {
    if (drawer === 'overview') {
      continue;
    }
    if (NATIONAL_DRAWER_LAYER_FAMILIES[drawer].includes(layerId)) {
      return drawer;
    }
  }
  throw new Error(`Unknown national layer id: ${layerId}`);
}

/**
 * The visible id in that drawer family, or null.
 * Overview is always null. Overlay drawers are non-null after
 * `nationalLayerVisibilityPolicy.normalize`.
 */
export function resolveNationalActiveLayer(
  drawer: NationalDrawerId,
  layers: readonly string[],
): NationalLayerId | null {
  const family = nationalLayerFamilyForDrawer(drawer);
  if (family == null) {
    return null;
  }

  const visible = new Set(dropUnpublishedNationalLayers(layers));
  return family.find((id) => visible.has(id)) ?? null;
}

/**
 * Exactly one visible id per overlay drawer family.
 * The first catalogue card is the default. Turning the active id off is a no-op.
 * Other families stay in the list.
 */
export const nationalLayerVisibilityPolicy = createExactlyOnePerFamilyLayerPolicy(
  NATIONAL_LAYER_FAMILIES,
  createMultiSelectLayerPolicy({ knownIds: NATIONAL_KNOWN_LAYER_IDS }),
);

export const nationalLayersParam = createLayersSessionParamDef({
  normalize: (layers) =>
    nationalLayerVisibilityPolicy.normalize(dropUnpublishedNationalLayers(layers)),
});

/**
 * True when this id is the live overlay fill. Overview is always false.
 * The `layers` list still remembers per-family selection for the next visit;
 * it does not mean fetch now.
 */
export function nationalFillQueryEnabled(
  drawer: NationalDrawerId,
  layers: readonly string[],
  layerId: NationalLayerId,
): boolean {
  return resolveNationalActiveLayer(drawer, layers) === layerId;
}

/**
 * Fill network for the active overlay layer only.
 * Overview has none. Inactive cards in the same drawer wait until selected.
 */
export function useNationalFillQueryEnabled(layerId: NationalLayerId): boolean {
  const [drawer] = useRouteSessionParam(NATIONAL_SCOPE, nationalDrawerParam);
  const [layers] = useRouteSessionParam(NATIONAL_SCOPE, nationalLayersParam);

  return nationalFillQueryEnabled(drawer, layers, layerId);
}

/**
 * Choropleth / ranking series fetch gate.
 * Overview (`NationalFigureScope mode="country"`) always fetches so Top 10
 * works without the map layer on. Map Detail still requires the layer visible.
 */
export function useNationalLayerSeriesEnabled(layerId: NationalLayerId): boolean {
  const figureMode = useNationalFigureMode();
  const mapVisible = useNationalFillQueryEnabled(layerId);
  return figureMode === 'country' || mapVisible;
}

/**
 * Whether one national layer id is in the visible list.
 * `onVisibleChange(false)` does not hide the card — the policy keeps exactly one on.
 */
export function useNationalLayerVisibility(layerId: NationalLayerId) {
  const { layers, setVisible } = useVisibleLayers(
    NATIONAL_SCOPE,
    nationalLayersParam,
    nationalLayerVisibilityPolicy,
  );
  const visible = layers.includes(layerId);

  const onVisibleChange = useCallback(
    (open: boolean) => {
      setVisible(layerId, open);
    },
    [layerId, setVisible],
  );

  return { visible, onVisibleChange };
}
