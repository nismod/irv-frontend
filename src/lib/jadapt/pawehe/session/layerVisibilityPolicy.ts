import { setLayerVisible, type VisibleLayers } from '@/lib/pawehe/session/layersParam';

/**
 * Route rules for the shared `layers` list.
 * The list stays ordered ids. A route decides which ids may be on together.
 */
export type LayerVisibilityPolicy = {
  normalize(layers: VisibleLayers): VisibleLayers;
  setVisible(layers: VisibleLayers, id: string, visible: boolean): VisibleLayers;
};

/** Any known id may be on. Unknown ids are dropped on normalize. */
export function createMultiSelectLayerPolicy(options?: {
  knownIds?: readonly string[];
}): LayerVisibilityPolicy {
  const known = options?.knownIds ? new Set(options.knownIds) : null;

  return {
    normalize(layers) {
      return known ? layers.filter((id) => known.has(id)) : layers;
    },
    setVisible(layers, id, visible) {
      return setLayerVisible(layers, id, visible);
    },
  };
}

function enforceAtMostOneIdPerFamily(
  layers: VisibleLayers,
  families: readonly (readonly string[])[],
): VisibleLayers {
  let next = layers;

  for (const family of families) {
    const familySet = new Set(family);
    const visibleInFamily = next.filter((id) => familySet.has(id));

    if (visibleInFamily.length <= 1) {
      continue;
    }

    const keep = visibleInFamily[0];
    next = next.filter((id) => !familySet.has(id) || id === keep);
  }

  return next;
}

function clearOtherIdsInFamily(
  layers: VisibleLayers,
  family: readonly string[],
  activeId: string,
): VisibleLayers {
  const siblings = new Set(family.filter((id) => id !== activeId));
  return layers.filter((id) => !siblings.has(id));
}

/**
 * At most one visible id per family. Off is allowed — a family may be empty.
 * Turning one on removes the others in that family and appends the new id.
 * Ids in other families stay, in their existing order.
 * When every family must keep one id on, use
 * `createExactlyOnePerFamilyLayerPolicy`.
 */
export function createExclusiveFamilyLayerPolicy(
  families: readonly (readonly string[])[],
  inner: LayerVisibilityPolicy,
): LayerVisibilityPolicy {
  return {
    normalize(layers) {
      return enforceAtMostOneIdPerFamily(inner.normalize(layers), families);
    },
    setVisible(layers, id, visible) {
      if (!visible) {
        return inner.setVisible(layers, id, false);
      }

      const family = families.find((entry) => entry.includes(id));
      const withoutSiblings = family ? clearOtherIdsInFamily(layers, family, id) : layers;

      return inner.setVisible(withoutSiblings, id, true);
    },
  };
}

/** Append `family[0]` for each family with no visible id, in family-list order. */
function fillEmptyFamilies(
  layers: VisibleLayers,
  families: readonly (readonly string[])[],
): VisibleLayers {
  const visible = new Set(layers);
  const missing: string[] = [];

  for (const family of families) {
    const defaultId = family[0];
    if (defaultId == null) {
      continue;
    }
    if (!family.some((id) => visible.has(id))) {
      missing.push(defaultId);
      visible.add(defaultId);
    }
  }

  return missing.length === 0 ? layers : [...layers, ...missing];
}

/**
 * Exactly one visible id per family.
 * Empty families receive the first id. Turning an id off is a no-op.
 * Turning one on removes the others in that family and appends the new id.
 */
export function createExactlyOnePerFamilyLayerPolicy(
  families: readonly (readonly string[])[],
  inner: LayerVisibilityPolicy,
): LayerVisibilityPolicy {
  const exclusive = createExclusiveFamilyLayerPolicy(families, inner);

  return {
    normalize(layers) {
      return fillEmptyFamilies(exclusive.normalize(layers), families);
    },
    setVisible(layers, id, visible) {
      if (!visible) {
        return layers;
      }

      return exclusive.setVisible(layers, id, true);
    },
  };
}

/** Paint stack, bottom → top. */
export const LAYER_STACK_TIERS = [
  'base-raster',
  'base-polygon',
  'sparse-raster',
  'top-vector',
] as const;

export type LayerStackTier = (typeof LAYER_STACK_TIERS)[number];

const DEFAULT_STACK_TIER: LayerStackTier = 'base-raster';

function resolveLayerTier(
  id: string,
  tierById: Readonly<Record<string, LayerStackTier>>,
): LayerStackTier {
  return tierById[id] ?? DEFAULT_STACK_TIER;
}

function getTierRank(id: string, tierById: Readonly<Record<string, LayerStackTier>>): number {
  const rank = LAYER_STACK_TIERS.indexOf(resolveLayerTier(id, tierById));
  return rank === -1 ? LAYER_STACK_TIERS.length : rank;
}

/** Stable sort. Within-tier order is the input order. */
function sortLayersByStackTier(
  layers: VisibleLayers,
  tierById: Readonly<Record<string, LayerStackTier>>,
): VisibleLayers {
  return [...layers].sort(
    (left, right) => getTierRank(left, tierById) - getTierRank(right, tierById),
  );
}

/** Strip `id`, restack the rest, then append it at the end of its tier. */
function insertIdAtEndOfTier(
  layers: VisibleLayers,
  id: string,
  tierById: Readonly<Record<string, LayerStackTier>>,
): VisibleLayers {
  const remaining = sortLayersByStackTier(
    layers.filter((entry) => entry !== id),
    tierById,
  );
  const rank = getTierRank(id, tierById);
  const insertAt = remaining.findIndex((entry) => getTierRank(entry, tierById) > rank);
  const next = [...remaining];
  next.splice(insertAt === -1 ? remaining.length : insertAt, 0, id);
  return next;
}

/**
 * URL order is paint order (bottom → top).
 * Enable inserts at the end of the id's tier — last-in on top within the tier.
 * Re-enable moves. `normalize` re-buckets and keeps within-tier order.
 * Unmapped ids use `base-raster`. Compose outside exclusive-family.
 */
export function createStackTierLayerPolicy(options: {
  tierById: Readonly<Record<string, LayerStackTier>>;
  inner: LayerVisibilityPolicy;
}): LayerVisibilityPolicy {
  const { tierById, inner } = options;

  return {
    normalize(layers) {
      return sortLayersByStackTier(inner.normalize(layers), tierById);
    },
    setVisible(layers, id, visible) {
      if (!visible) {
        return inner.setVisible(layers, id, false);
      }

      return insertIdAtEndOfTier(inner.setVisible(layers, id, true), id, tierById);
    },
  };
}
