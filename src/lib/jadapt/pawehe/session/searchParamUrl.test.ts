import { describe, expect, it } from 'vitest';

import { replaceSearchParams } from './searchParamUrl';

describe('replaceSearchParams', () => {
  it('sets and deletes keys on the current query', () => {
    const current = new URLSearchParams('drawer=layers&keep=1');

    expect(
      replaceSearchParams('/national', current, {
        drawer: null,
        layers: 'roads',
      }),
    ).toBe('/national?keep=1&layers=roads');
  });

  it('returns a bare pathname when the query becomes empty', () => {
    const current = new URLSearchParams('drawer=layers');

    expect(replaceSearchParams('/national', current, { drawer: null })).toBe('/national');
  });

  it('merges multiple updates in one pass (shared writer contract)', () => {
    const current = new URLSearchParams();

    expect(
      replaceSearchParams('/national', current, {
        drawer: 'layers',
        layers: 'roads',
      }),
    ).toBe('/national?drawer=layers&layers=roads');
  });

  it('chains sequential replaces so a later write keeps earlier keys', () => {
    const first = replaceSearchParams('/national', new URLSearchParams(), {
      drawer: 'layers',
    });
    const afterFirst = new URLSearchParams(first.split('?')[1] ?? '');

    expect(replaceSearchParams('/national', afterFirst, { layers: 'roads' })).toBe(
      '/national?drawer=layers&layers=roads',
    );
  });
});
