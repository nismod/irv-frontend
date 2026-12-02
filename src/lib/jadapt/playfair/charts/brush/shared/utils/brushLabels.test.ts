import { describe, expect, it } from 'vitest';

import { readBrushExtentPixels, resolveBrushRangeLabelLayout } from './brushLabels';

const formatYear = (value: number) => String(Math.round(value));

describe('readBrushExtentPixels', () => {
  it('returns ordered handle pixels from brush state', () => {
    expect(
      readBrushExtentPixels({
        state: { extent: { x0: 120, x1: 40 } },
      }),
    ).toEqual({
      startX: 40,
      endX: 120,
    });
  });

  it('returns null for an uninitialized brush extent', () => {
    expect(
      readBrushExtentPixels({
        state: { extent: { x0: -1, x1: 80 } },
      }),
    ).toBe(null);
  });
});

describe('resolveBrushRangeLabelLayout', () => {
  it('centers plain labels on handles when they are far apart', () => {
    expect(
      resolveBrushRangeLabelLayout({
        startX: 40,
        endX: 200,
        startValue: 2018,
        endValue: 2022,
        formatValue: formatYear,
      }),
    ).toEqual({
      collapsed: false,
      start: { x: 40, textAnchor: 'middle', text: '2018' },
      end: { x: 200, textAnchor: 'middle', text: '2022' },
    });
  });

  it('merges into one span label when handles are close together', () => {
    expect(
      resolveBrushRangeLabelLayout({
        startX: 100,
        endX: 120,
        startValue: 2019,
        endValue: 2020,
        formatValue: formatYear,
      }),
    ).toEqual({
      collapsed: true,
      start: { x: 110, textAnchor: 'middle', text: '2019–2020' },
      end: null,
    });
  });

  it('returns a single label when handles share the same pixel', () => {
    expect(
      resolveBrushRangeLabelLayout({
        startX: 80,
        endX: 80,
        startValue: 2019,
        endValue: 2019,
        formatValue: formatYear,
      }),
    ).toEqual({
      collapsed: true,
      start: { x: 80, textAnchor: 'middle', text: '2019' },
      end: null,
    });
  });

  it('shows a span label when collapsed handles have different values', () => {
    expect(
      resolveBrushRangeLabelLayout({
        startX: 80,
        endX: 80.5,
        startValue: 2019,
        endValue: 2020,
        formatValue: formatYear,
        collapseThresholdPx: 1,
      }),
    ).toEqual({
      collapsed: true,
      start: { x: 80.25, textAnchor: 'middle', text: '2019–2020' },
      end: null,
    });
  });

  it('orders swapped handle pixels before laying out labels', () => {
    expect(
      resolveBrushRangeLabelLayout({
        startX: 200,
        endX: 40,
        startValue: 2018,
        endValue: 2022,
        formatValue: formatYear,
      }),
    ).toEqual({
      collapsed: false,
      start: { x: 40, textAnchor: 'middle', text: '2018' },
      end: { x: 200, textAnchor: 'middle', text: '2022' },
    });
  });

  it('clamps merged labels to the chart width', () => {
    expect(
      resolveBrushRangeLabelLayout({
        startX: 2,
        endX: 10,
        startValue: 2019,
        endValue: 2020,
        formatValue: formatYear,
        innerWidth: 300,
      }),
    ).toEqual({
      collapsed: true,
      start: { x: 6, textAnchor: 'middle', text: '2019–2020' },
      end: null,
    });
  });
});
