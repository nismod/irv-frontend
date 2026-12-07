import { describe, expect, it } from 'vitest';

import {
  getSingleYearComparisonLabel,
  normalizeSelectionToSnapTargets,
  resolvePreviousCatalogYear,
  resolveSnapTargets,
  resolveYearIndex,
  resolveYearList,
  snapBrushRange,
  snapBrushValue,
  stepYearInOrderedList,
  stepYearRangeInOrderedList,
} from './years';

describe('resolveYearIndex', () => {
  const years = [1800, 1801, 1804, 1805];

  it('returns the exact index when the year is present', () => {
    expect(resolveYearIndex(years, 1804)).toBe(2);
  });

  it('snaps to the nearest year index when absent', () => {
    expect(resolveYearIndex(years, 1803)).toBe(2);
  });
});

describe('stepYearInOrderedList', () => {
  const years = [1800, 1801, 1804, 1805];

  it('steps forward and backward through ordered years', () => {
    expect(stepYearInOrderedList(years, 1801, 1)).toBe(1804);
    expect(stepYearInOrderedList(years, 1804, -1)).toBe(1801);
  });

  it('clamps at the ends of the list', () => {
    expect(stepYearInOrderedList(years, 1800, -1)).toBe(1800);
    expect(stepYearInOrderedList(years, 1805, 1)).toBe(1805);
  });
});

describe('stepYearRangeInOrderedList', () => {
  const years = [1800, 1801, 1802, 1804, 1805];

  it('shifts the range by one catalog step while preserving span', () => {
    expect(stepYearRangeInOrderedList(years, [1800, 1804], 1)).toEqual([1801, 1805]);
    expect(stepYearRangeInOrderedList(years, [1801, 1805], -1)).toEqual([1800, 1804]);
  });

  it('clamps at the ends of the list', () => {
    expect(stepYearRangeInOrderedList(years, [1800, 1801], -1)).toEqual([1800, 1801]);
    expect(stepYearRangeInOrderedList(years, [1804, 1805], 1)).toEqual([1804, 1805]);
  });
});

describe('resolveYearList', () => {
  it('uses catalog years when guideTo is catalog', () => {
    expect(
      resolveYearList({
        source: 'catalog',
        catalogYears: [2018, 2020, 2022],
        dataYears: [2019],
      }),
    ).toEqual([2018, 2020, 2022]);
  });

  it('uses data years when guideTo is data', () => {
    expect(
      resolveYearList({
        source: 'data',
        catalogYears: [2016, 2018, 2020],
        dataYears: [2019, 2021],
      }),
    ).toEqual([2019, 2021]);
  });
});

describe('snapBrushRange', () => {
  const catalog = [2016, 2018, 2020, 2022, 2024];
  const fullRange: [number, number] = [2016, 2024];

  it('snaps each edge independently to catalog years', () => {
    expect(
      snapBrushRange({
        rawStart: 2017.2,
        rawEnd: 2023.1,
        snapTargets: catalog,
        fullRange,
      }),
    ).toEqual([2018, 2024]);
  });

  it('snaps resize handles without dragging the opposite edge', () => {
    const first = snapBrushRange({
      rawStart: 2017.4,
      rawEnd: 2022.9,
      snapTargets: catalog,
      fullRange,
    });

    const resizedStart = snapBrushRange({
      rawStart: 2019.1,
      rawEnd: 2022.9,
      snapTargets: catalog,
      fullRange,
    });

    expect(first).toEqual([2018, 2022]);
    expect(resizedStart[1]).toBe(2022);
    expect(resizedStart[0]).not.toBe(first[0]);
  });
});

describe('resolveSnapTargets', () => {
  it('returns null for annual snapping', () => {
    expect(
      resolveSnapTargets({
        snapTo: 'annual',
        catalogYears: [2018, 2020],
        dataYears: [2019],
      }),
    ).toBe(null);
  });
});

describe('snapBrushValue', () => {
  const fullRange: [number, number] = [2016, 2024];

  it('rounds to any whole year in fullRange when snapTargets is null', () => {
    expect(
      snapBrushValue({
        value: 2016.4,
        snapTargets: null,
        fullRange,
      }),
    ).toBe(2016);

    expect(
      snapBrushValue({
        value: 2017.2,
        snapTargets: null,
        fullRange,
      }),
    ).toBe(2017);
  });
});

describe('resolvePreviousCatalogYear', () => {
  it('returns the latest catalog year before the current year', () => {
    expect(resolvePreviousCatalogYear([1800, 1805, 1810], 1810)).toBe(1805);
    expect(resolvePreviousCatalogYear([1800, 1805, 1810], 1805)).toBe(1800);
  });

  it('returns null when no earlier catalog year exists', () => {
    expect(resolvePreviousCatalogYear([1800, 1805, 1810], 1800)).toBe(null);
  });
});

describe('getSingleYearComparisonLabel', () => {
  it('formats a year pair chronologically', () => {
    expect(getSingleYearComparisonLabel(1800, 1805)).toBe('1800 to 1805');
    expect(getSingleYearComparisonLabel(1805, 1800)).toBe('1800 to 1805');
  });
});

describe('normalizeSelectionToSnapTargets', () => {
  const dataYears = [2018, 2019, 2020, 2022, 2024];
  const fullRange: [number, number] = [2016, 2024];

  it('moves a stale single-year selection to the first data year', () => {
    expect(
      normalizeSelectionToSnapTargets({
        selectedRange: [2017, 2017],
        snapTargets: dataYears,
        fullRange,
      }),
    ).toEqual([2018, 2018]);
  });

  it('leaves a valid single-year selection unchanged', () => {
    expect(
      normalizeSelectionToSnapTargets({
        selectedRange: [2020, 2020],
        snapTargets: dataYears,
        fullRange,
      }),
    ).toEqual(null);
  });

  it('does nothing for annual snapping', () => {
    expect(
      normalizeSelectionToSnapTargets({
        selectedRange: [2017, 2017],
        snapTargets: null,
        fullRange,
      }),
    ).toBe(null);
  });
});
