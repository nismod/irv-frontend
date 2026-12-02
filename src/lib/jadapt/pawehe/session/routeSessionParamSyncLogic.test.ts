import { describe, expect, it } from 'vitest';

import {
  buildRouteSessionParamsSearch,
  normalizeRouteSessionParam,
  resolveRouteSessionParamMountSync,
  serializeRouteSessionParamForUrl,
  shouldHydrateRouteSessionParamFromUrl,
  shouldSyncRouteSessionParamToUrl,
  type RouteSessionParamDef,
} from './routeSessionParamSyncLogic';

const DRAWER_VALUES = ['map', 'layers', 'charts'] as const;
type Drawer = (typeof DRAWER_VALUES)[number];

const drawerParam: RouteSessionParamDef<Drawer> = {
  key: 'drawer',
  defaultValue: 'map',
  codec: {
    parse: (raw) =>
      raw && (DRAWER_VALUES as readonly string[]).includes(raw) ? (raw as Drawer) : null,
    serialize: (value) => value,
  },
};

const alwaysPresentParam: RouteSessionParamDef<string> = {
  key: 'mode',
  defaultValue: 'live',
  omitWhenDefault: false,
  codec: {
    parse: (raw) => raw,
    serialize: (value) => value,
  },
};

describe('normalizeRouteSessionParam', () => {
  it('parses valid raw values and falls back to default', () => {
    expect(normalizeRouteSessionParam('layers', drawerParam)).toBe('layers');
    expect(normalizeRouteSessionParam(null, drawerParam)).toBe('map');
    expect(normalizeRouteSessionParam('nope', drawerParam)).toBe('map');
  });
});

describe('resolveRouteSessionParamMountSync', () => {
  it('hydrates session when the query key is present', () => {
    expect(resolveRouteSessionParamMountSync(drawerParam, true, 'layers', 'map')).toEqual({
      type: 'hydrate-session-from-url',
      value: 'layers',
    });
  });

  it('restores URL when omit-default key is absent and session is non-default', () => {
    expect(resolveRouteSessionParamMountSync(drawerParam, false, 'map', 'layers')).toEqual({
      type: 'restore-url-from-session',
      value: 'layers',
    });
  });

  it('does nothing when omit-default key is absent and session is default', () => {
    expect(resolveRouteSessionParamMountSync(drawerParam, false, 'map', 'map')).toEqual({
      type: 'none',
    });
  });
});

describe('shouldSyncRouteSessionParamToUrl', () => {
  it('is true only when session and URL disagree', () => {
    expect(shouldSyncRouteSessionParamToUrl(drawerParam, 'layers', 'map')).toBe(true);
    expect(shouldSyncRouteSessionParamToUrl(drawerParam, 'layers', 'layers')).toBe(false);
  });
});

describe('shouldHydrateRouteSessionParamFromUrl', () => {
  it('hydrates when a present key disagrees with session', () => {
    expect(shouldHydrateRouteSessionParamFromUrl(true, drawerParam, 'map', 'layers')).toBe(true);
  });

  it('treats an absent omit-default key as default (Back to overview)', () => {
    expect(shouldHydrateRouteSessionParamFromUrl(false, drawerParam, 'layers', 'map')).toBe(true);
    expect(shouldHydrateRouteSessionParamFromUrl(false, drawerParam, 'map', 'map')).toBe(false);
  });

  it('does not imply a value when omitWhenDefault is false and key is absent', () => {
    expect(shouldHydrateRouteSessionParamFromUrl(false, alwaysPresentParam, 'live', 'live')).toBe(
      false,
    );
  });
});

describe('serializeRouteSessionParamForUrl', () => {
  it('omits the default value and serializes non-defaults', () => {
    expect(serializeRouteSessionParamForUrl(drawerParam, 'map')).toBeNull();
    expect(serializeRouteSessionParamForUrl(drawerParam, 'layers')).toBe('layers');
  });

  it('keeps the default when omitWhenDefault is false', () => {
    expect(serializeRouteSessionParamForUrl(alwaysPresentParam, 'live')).toBe('live');
  });
});

describe('buildRouteSessionParamsSearch', () => {
  it('builds a query string and skips omit-default keys', () => {
    expect(buildRouteSessionParamsSearch([drawerParam], () => 'map')).toBe('');
    expect(buildRouteSessionParamsSearch([drawerParam], () => 'layers')).toBe('drawer=layers');
  });
});
