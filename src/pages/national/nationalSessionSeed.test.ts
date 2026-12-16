import { describe, expect, it } from 'vitest';

import { createPaweheStore } from '@/lib/pawehe/session/paweheStore';
import { getRouteSessionParam, seedPaweheStore } from '@/lib/pawehe/session/routeSessionParamAtoms';

import { nationalAdminLevelParam } from '@/pages/national/nationalAdminLevel';
import { NATIONAL_SCOPE, nationalDrawerParam } from '@/pages/national/nationalDrawers';
import { NATIONAL_LAYER_IDS, nationalLayersParam } from '@/pages/national/nationalLayers';
import {
  nationalEntrySearch,
  nationalSearchParamsFromUrl,
} from '@/pages/national/nationalSessionSeed';

function leftoverRiskStore() {
  const store = createPaweheStore();
  seedPaweheStore(store, [
    { scope: NATIONAL_SCOPE, key: nationalDrawerParam.key, value: 'risk' },
    { scope: NATIONAL_SCOPE, key: nationalAdminLevelParam.key, value: 2 },
    {
      scope: NATIONAL_SCOPE,
      key: nationalLayersParam.key,
      value: nationalLayersParam.codec.parse(NATIONAL_LAYER_IDS.tropicalCycloneWind),
    },
  ]);
  return store;
}

describe('nationalSearchParamsFromUrl', () => {
  it('keeps a single value and preserves repeated keys', () => {
    const search = nationalSearchParamsFromUrl(
      new URLSearchParams('drawer=hazard&layers=roads&layers=rail&foo=1'),
    );

    expect(search).toEqual({
      drawer: 'hazard',
      layers: ['roads', 'rail'],
      foo: '1',
    });
  });
});

describe('nationalEntrySearch', () => {
  it('keeps a requested drawer over leftover session', () => {
    const store = leftoverRiskStore();

    expect(nationalEntrySearch({ drawer: 'hazard' }, store)).toBe('drawer=hazard');
    expect(
      getRouteSessionParam(
        NATIONAL_SCOPE,
        nationalDrawerParam.key,
        nationalDrawerParam.defaultValue,
        store,
      ),
    ).toBe('hazard');
  });

  it('drops unknown keys and leftover layers or admin on a drawer request', () => {
    const store = leftoverRiskStore();
    const search = nationalEntrySearch({ drawer: 'hazard', foo: '1', view: 'map' }, store);

    expect(search).toBe('drawer=hazard');
    expect(search).not.toContain('foo=');
    expect(search).not.toContain('admin=');
    expect(search).not.toContain('layers=');
    expect(
      getRouteSessionParam(
        NATIONAL_SCOPE,
        nationalAdminLevelParam.key,
        nationalAdminLevelParam.defaultValue,
        store,
      ),
    ).toBe(1);
    expect(
      getRouteSessionParam(
        NATIONAL_SCOPE,
        nationalLayersParam.key,
        nationalLayersParam.defaultValue,
        store,
      ),
    ).toEqual(nationalLayersParam.defaultValue);
  });

  it('restores leftover session when the request has no National keys', () => {
    const store = leftoverRiskStore();
    const leftover = nationalEntrySearch({ foo: '1' }, store);

    expect(leftover).toContain('drawer=risk');
    expect(leftover).toContain('admin=2');
    expect(leftover).toContain(NATIONAL_LAYER_IDS.tropicalCycloneWind);
    expect(
      getRouteSessionParam(
        NATIONAL_SCOPE,
        nationalDrawerParam.key,
        nationalDrawerParam.defaultValue,
        store,
      ),
    ).toBe('risk');
  });

  it('canonicalizes default and invalid drawers the same way store restore omits Overview', () => {
    const leftover = leftoverRiskStore();

    expect(nationalEntrySearch({ drawer: 'overview' }, leftover)).toBe('');
    expect(
      getRouteSessionParam(
        NATIONAL_SCOPE,
        nationalDrawerParam.key,
        nationalDrawerParam.defaultValue,
        leftover,
      ),
    ).toBe('overview');

    const invalid = leftoverRiskStore();
    expect(nationalEntrySearch({ drawer: 'nope' }, invalid)).toBe('');
    expect(
      getRouteSessionParam(
        NATIONAL_SCOPE,
        nationalDrawerParam.key,
        nationalDrawerParam.defaultValue,
        invalid,
      ),
    ).toBe('overview');
  });
});
