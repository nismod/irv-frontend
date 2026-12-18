import type { RouteSessionParamDef } from '@/lib/pawehe/session/routeSessionParamSyncLogic';

/** Ordered visible layer ids synced to `?layers=` (comma-separated). */
export type VisibleLayers = readonly string[];

/** Query key for visible layer ids. */
export const LAYERS_PARAM_KEY = 'layers' as const;

/** Empty visible-layer list (no `?layers=`). */
export const EMPTY_VISIBLE_LAYERS: VisibleLayers = [];

const LAYER_ID_PATTERN = /^[\w-]+$/;

/** Keeps the first occurrence of each id. Order matches the input. */
function dedupeLayerIds(ids: readonly string[]): VisibleLayers {
  const seen = new Set<string>();
  const unique: string[] = [];

  for (const id of ids) {
    if (seen.has(id)) {
      continue;
    }

    seen.add(id);
    unique.push(id);
  }

  return unique;
}

function parseLayerId(raw: string): string | null {
  const id = raw.trim();
  if (id === '' || !LAYER_ID_PATTERN.test(id)) {
    return null;
  }

  return id;
}

/**
 * Appends `id` when turning it on. Removes it when turning it off.
 * Existing order is kept.
 */
export function setLayerVisible(
  layers: VisibleLayers,
  id: string,
  visible: boolean,
): VisibleLayers {
  if (visible) {
    return layers.includes(id) ? layers : [...layers, id];
  }

  return layers.filter((entry) => entry !== id);
}

/** `null` when the query value is missing or empty. Drops invalid tokens. */
export function parseVisibleLayers(raw: string | null): VisibleLayers | null {
  if (raw == null || raw === '') {
    return null;
  }

  const ids = raw
    .split(',')
    .map(parseLayerId)
    .filter((id): id is string => id != null);

  return dedupeLayerIds(ids);
}

/** Comma-join layer ids for `?layers=`. */
export function serializeVisibleLayers(layers: VisibleLayers): string {
  return layers.join(',');
}

/** Order-sensitive equality for visible layer id lists. */
export function visibleLayersEqual(a: VisibleLayers, b: VisibleLayers): boolean {
  if (a.length !== b.length) {
    return false;
  }

  return a.every((id, index) => id === b[index]);
}

/**
 * `?layers=` session param. The list is an ordered set of ids.
 * Pass `normalize` for route rules applied on read.
 * `defaultValue` is `normalize([])` so filling policies omit the key at their
 * filled defaults. Empty stays the empty singleton.
 */
export function createLayersSessionParamDef(options?: {
  normalize?: (layers: VisibleLayers) => VisibleLayers;
}): RouteSessionParamDef<VisibleLayers> {
  const normalize = options?.normalize ?? ((layers: VisibleLayers) => layers);
  const normalizedDefault = normalize(EMPTY_VISIBLE_LAYERS);
  const defaultValue = normalizedDefault.length === 0 ? EMPTY_VISIBLE_LAYERS : normalizedDefault;

  return {
    key: LAYERS_PARAM_KEY,
    defaultValue,
    codec: {
      parse: (raw) => {
        const parsed = parseVisibleLayers(raw);
        return parsed == null ? null : normalize(parsed);
      },
      serialize: (value) => serializeVisibleLayers(value),
      equals: visibleLayersEqual,
    },
  };
}
