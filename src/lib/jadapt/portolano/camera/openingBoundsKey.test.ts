import { describe, expect, it } from 'vitest';

import { openingBoundsChanged, openingBoundsKey } from './useOpeningBoundsFit';

const KENYA_BOUNDS: [number, number, number, number] = [33.91, -4.68, 41.907, 5.033];
const MOZAMBIQUE_BOUNDS: [number, number, number, number] = [30.216, -26.868, 40.838, -10.473];

describe('openingBoundsKey', () => {
  it('keys west-south-east-north tuples by value', () => {
    expect(openingBoundsKey(KENYA_BOUNDS)).toBe(openingBoundsKey([...KENYA_BOUNDS]));
    expect(openingBoundsKey(KENYA_BOUNDS)).not.toBe(openingBoundsKey(MOZAMBIQUE_BOUNDS));
  });
});

describe('openingBoundsChanged', () => {
  it('is true only when both keys exist and differ', () => {
    const kenya = openingBoundsKey(KENYA_BOUNDS);
    const mozambique = openingBoundsKey(MOZAMBIQUE_BOUNDS);

    expect(openingBoundsChanged(kenya, mozambique)).toBe(true);
    expect(openingBoundsChanged(kenya, kenya)).toBe(false);
    expect(openingBoundsChanged(null, kenya)).toBe(false);
    expect(openingBoundsChanged(kenya, null)).toBe(false);
  });
});
