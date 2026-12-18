import { describe, expect, it } from 'vitest';

import { replaceSearchParams } from './searchParamUrl';

describe('replaceSearchParams', () => {
  it('sets and deletes keys on the current query', () => {
    const current = new URLSearchParams('drawer=layers&keep=1');

    expect(
      replaceSearchParams('/overview', current, {
        drawer: null,
        layers: 'roads',
      }),
    ).toBe('/overview?keep=1&layers=roads');
  });

  it('returns a bare pathname when the query becomes empty', () => {
    const current = new URLSearchParams('drawer=layers');

    expect(replaceSearchParams('/overview', current, { drawer: null })).toBe('/overview');
  });

  it('merges multiple updates in one pass (shared writer contract)', () => {
    const current = new URLSearchParams();

    expect(
      replaceSearchParams('/overview', current, {
        drawer: 'layers',
        layers: 'roads',
      }),
    ).toBe('/overview?drawer=layers&layers=roads');
  });

  it('chains sequential replaces so a later write keeps earlier keys', () => {
    const first = replaceSearchParams('/overview', new URLSearchParams(), {
      drawer: 'layers',
    });
    const afterFirst = new URLSearchParams(first.split('?')[1] ?? '');

    expect(replaceSearchParams('/overview', afterFirst, { layers: 'roads' })).toBe(
      '/overview?drawer=layers&layers=roads',
    );
  });
});
