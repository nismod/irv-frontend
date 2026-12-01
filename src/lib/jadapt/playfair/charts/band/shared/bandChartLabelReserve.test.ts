import { describe, expect, it } from 'vitest';

import {
  resolveDivergingHorizontalValueScaleRange,
  resolveDivergingVerticalValueScaleRange,
} from './bandChartLabelReserve';

describe('resolveDivergingHorizontalValueScaleRange', () => {
  it('centers the range midpoint on the plot so domain zero stays fixed', () => {
    const innerWidth = 320;
    const [start, end] = resolveDivergingHorizontalValueScaleRange(innerWidth);

    expect((start + end) / 2).toBe(innerWidth / 2);
    expect(start > 0).toBeTruthy();
    expect(end < innerWidth).toBeTruthy();
  });

  it('keeps equal insets when the min-span floor shrinks gutters', () => {
    const innerWidth = 60;
    const [start, end] = resolveDivergingHorizontalValueScaleRange(innerWidth);

    expect(start).toBe(innerWidth - end);
    expect((start + end) / 2).toBe(innerWidth / 2);
  });
});

describe('resolveDivergingVerticalValueScaleRange', () => {
  it('centers the range midpoint on the plot so domain zero stays fixed', () => {
    const innerHeight = 220;
    const [yMax, yMin] = resolveDivergingVerticalValueScaleRange(innerHeight);

    expect((yMax + yMin) / 2).toBe(innerHeight / 2);
    expect(yMin > 0).toBeTruthy();
    expect(yMax < innerHeight).toBeTruthy();
    expect(yMax > yMin).toBeTruthy();
  });

  it('keeps equal insets when the min-span floor shrinks gutters', () => {
    const innerHeight = 60;
    const [yMax, yMin] = resolveDivergingVerticalValueScaleRange(innerHeight);

    expect(yMin).toBe(innerHeight - yMax);
    expect((yMax + yMin) / 2).toBe(innerHeight / 2);
  });
});
