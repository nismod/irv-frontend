/**
 * Bidirectional codec for a scalar URL search-param value.
 * `parse` returns `null` when the raw string is absent or invalid.
 */
export type ParamCodec<T> = {
  parse: (raw: string | null) => T | null;
  serialize: (value: T) => string;
  equals?: (a: T, b: T) => boolean;
};

/**
 * Scalar route session param definition.
 * URL mirroring uses these defs; session truth lives in route session atoms.
 */
export type RouteSessionParamDef<T = unknown> = {
  key: string;
  defaultValue: T;
  codec: ParamCodec<T>;
  /** When true (default), omit the query key when the value equals `defaultValue`. */
  omitWhenDefault?: boolean;
};

/**
 * Heterogeneous param lists for `RouteSession` / URL sync.
 * Intentionally loose so typed defs (e.g. drawer unions) assign into one array.
 */
export type RouteSessionParamListItem = RouteSessionParamDef<any>;

export type RouteSessionParamMountAction<T = unknown> =
  | { type: 'hydrate-session-from-url'; value: T }
  | { type: 'restore-url-from-session'; value: T }
  | { type: 'none' };

/** Parses a raw query value, falling back to the param default. */
export function normalizeRouteSessionParam<T>(raw: string | null, def: RouteSessionParamDef<T>): T {
  return def.codec.parse(raw) ?? def.defaultValue;
}

function valuesEqual<T>(def: RouteSessionParamDef<T>, left: T, right: T): boolean {
  const equals = def.codec.equals ?? Object.is;
  return equals(left, right);
}

/**
 * Mount-time decision (not Back/forward). URL wins when the query key is
 * present; otherwise restore URL from session when session differs from
 * default (or from URL when `omitWhenDefault: false`). Live navigation uses
 * `shouldHydrateRouteSessionParamFromUrl` instead.
 */
export function resolveRouteSessionParamMountSync<T>(
  def: RouteSessionParamDef<T>,
  urlParamPresent: boolean,
  urlValue: T,
  sessionValue: T,
): RouteSessionParamMountAction<T> {
  if (urlParamPresent) {
    return { type: 'hydrate-session-from-url', value: urlValue };
  }

  const shouldRestore =
    def.omitWhenDefault !== false
      ? !valuesEqual(def, sessionValue, def.defaultValue)
      : !valuesEqual(def, sessionValue, urlValue);

  if (shouldRestore) {
    return { type: 'restore-url-from-session', value: sessionValue };
  }

  return { type: 'none' };
}

/** True when session and URL disagree and the URL should be updated. */
export function shouldSyncRouteSessionParamToUrl<T>(
  def: RouteSessionParamDef<T>,
  sessionValue: T,
  urlValue: T,
): boolean {
  return !valuesEqual(def, sessionValue, urlValue);
}

/**
 * True when live URL (back/forward or Link) should overwrite session.
 * Present key: hydrate when session ≠ urlValue.
 * Absent key with omitWhenDefault: the omission means default — hydrate when
 * session ≠ default (so Back to a clean overview URL resets drawer).
 * Absent key with omitWhenDefault false: do not imply a value (mount restore
 * still uses `resolveRouteSessionParamMountSync`, not this helper).
 */
export function shouldHydrateRouteSessionParamFromUrl<T>(
  urlParamPresent: boolean,
  def: RouteSessionParamDef<T>,
  sessionValue: T,
  urlValue: T,
): boolean {
  if (!urlParamPresent) {
    if (def.omitWhenDefault === false) {
      return false;
    }
    return !valuesEqual(def, sessionValue, def.defaultValue);
  }

  return !valuesEqual(def, sessionValue, urlValue);
}

/**
 * Serializes for URL replace. Returns `null` to delete the key when the
 * value equals the default and `omitWhenDefault` is not false.
 */
export function serializeRouteSessionParamForUrl<T>(
  def: RouteSessionParamDef<T>,
  value: T,
): string | null {
  if (def.omitWhenDefault !== false && valuesEqual(def, value, def.defaultValue)) {
    return null;
  }

  return def.codec.serialize(value);
}

/**
 * Builds a query string from route session param defs and scope-local values.
 * Keys whose serialization is `null` (omit-when-default) are left out.
 * Callers must supply values from the same route scope — never another route's
 * request query (e.g. do not forward overview `?drawer=` into a detail route).
 */
export function buildRouteSessionParamsSearch(
  defs: readonly RouteSessionParamListItem[],
  getValue: (def: RouteSessionParamListItem) => unknown,
): string {
  const params = new URLSearchParams();

  for (const def of defs) {
    const serialized = serializeRouteSessionParamForUrl(def, getValue(def));
    if (serialized != null) {
      params.set(def.key, serialized);
    }
  }

  return params.toString();
}
