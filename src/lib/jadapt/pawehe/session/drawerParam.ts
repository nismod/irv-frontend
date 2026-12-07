import type { RouteSessionParamDef } from '@/lib/pawehe/session/routeSessionParamSyncLogic';

/** Search-param key for the active dashboard drawer. */
export const DRAWER_PARAM_KEY = 'drawer' as const;

/**
 * Builds a `?drawer=` session param def restricted to `validValues`.
 * Invalid or missing query values fall back to `defaultValue` via the codec.
 */
export function createDrawerSessionParamDef<T extends string>(
  defaultValue: T,
  validValues: readonly T[],
): RouteSessionParamDef<T> {
  return {
    key: DRAWER_PARAM_KEY,
    defaultValue,
    codec: {
      parse: (raw) => (raw && validValues.includes(raw as T) ? (raw as T) : null),
      serialize: (value) => value,
    },
  };
}

/**
 * Builds a href with `?drawer=` (or appends to an existing query string).
 * Omits the param when `drawer` equals `defaultDrawer`.
 */
export function drawerParamHref(
  pathnameOrHref: string,
  drawer: string,
  defaultDrawer?: string,
): string {
  const questionIndex = pathnameOrHref.indexOf('?');
  const pathname = questionIndex === -1 ? pathnameOrHref : pathnameOrHref.slice(0, questionIndex);
  const params = new URLSearchParams(
    questionIndex === -1 ? '' : pathnameOrHref.slice(questionIndex + 1),
  );

  if (defaultDrawer !== undefined && drawer === defaultDrawer) {
    params.delete(DRAWER_PARAM_KEY);
  } else {
    params.set(DRAWER_PARAM_KEY, drawer);
  }

  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}
