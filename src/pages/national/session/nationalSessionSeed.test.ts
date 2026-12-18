/**
 * National URL helpers. No UI.
 *
 * `/national` uses these to choose the country query:
 * - a link that names drawer, layers, or admin wins over the last visit
 * - a bare visit restores the last National drawer, layers, and admin
 * - Overview is the default, so it stays off the URL
 */
import { describe, expect, it } from 'vitest';

import { createPaweheStore } from '@/lib/pawehe/session/paweheStore';
import { seedPaweheStore } from '@/lib/pawehe/session/routeSessionParamAtoms';

import { nationalAdminLevelParam } from '@/pages/national/catalogue/nationalAdminLevel';
import { NATIONAL_SCOPE, nationalDrawerParam } from '@/pages/national/catalogue/nationalDrawers';
import { NATIONAL_LAYER_IDS, nationalLayersParam } from '@/pages/national/catalogue/nationalLayers';
import {
  nationalEntrySearch,
  nationalSearchParamsFromUrl,
  nationalSessionSearchFromStore,
} from '@/pages/national/session/nationalSessionSeed';

/** Last National visit: Risk drawer, admin 2, tropical cyclone wind. */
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
  it('reads one value as text and repeated keys as a list', () => {
    expect(
      nationalSearchParamsFromUrl(
        new URLSearchParams('drawer=hazard&layers=roads&layers=rail&foo=1'),
      ),
    ).toEqual({
      drawer: 'hazard',
      layers: ['roads', 'rail'],
      foo: '1',
    });
  });
});

describe('nationalEntrySearch', () => {
  it('uses the drawer named in the link, even if the last visit was Risk', () => {
    expect(nationalEntrySearch({ drawer: 'hazard' }, leftoverRiskStore())).toBe('drawer=hazard');
  });

  it('ignores unknown keys and leftover layers or admin when the link names a drawer', () => {
    expect(
      nationalEntrySearch({ drawer: 'hazard', foo: '1', view: 'map' }, leftoverRiskStore()),
    ).toBe('drawer=hazard');
  });

  it('restores the last National visit when the link has no drawer, layers, or admin', () => {
    const store = leftoverRiskStore();

    expect(nationalEntrySearch({ foo: '1' }, store)).toBe(nationalSessionSearchFromStore(store));
  });

  it('leaves Overview off the URL, including when the drawer name is invalid', () => {
    expect(nationalEntrySearch({ drawer: 'overview' }, leftoverRiskStore())).toBe('');
    expect(nationalEntrySearch({ drawer: 'nope' }, leftoverRiskStore())).toBe('');
  });
});
