import { describe, expect, it } from 'vitest';

import { createContinuousAxisTickFormatter } from './continuousAxisTickFormat';

describe('createContinuousAxisTickFormatter', () => {
  it('keeps unit-interval ticks distinct', () => {
    const format = createContinuousAxisTickFormatter([0, 0.2, 0.4, 1]);
    expect(format(0)).toBe('0');
    expect(format(0.2)).toBe('0.2');
    expect(format(0.4)).toBe('0.4');
    expect(format(1)).toBe('1');
  });

  it('uses enough places for a fine step', () => {
    const format = createContinuousAxisTickFormatter([0, 0.01, 0.02]);
    expect(format(0)).toBe('0');
    expect(format(0.01)).toBe('0.01');
    expect(format(0.02)).toBe('0.02');
  });

  it('keeps narrow high domains distinct', () => {
    const format = createContinuousAxisTickFormatter([100.2, 100.4, 100.6]);
    expect(format(100.2)).toBe('100.2');
    expect(format(100.4)).toBe('100.4');
    expect(format(100.6)).toBe('100.6');
  });

  it('uses branded compact at or above 1000', () => {
    const format = createContinuousAxisTickFormatter([0, 10_000, 20_000]);
    expect(format(0)).toBe('0');
    expect(format(10_000)).toBe('10K');
    expect(format(20_000)).toBe('20K');
  });
});
