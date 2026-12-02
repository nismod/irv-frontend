import { describe, expect, it } from 'vitest';

import { COMPACT_BAR_END_OPTIONS, formatCompact, formatSignedCompact } from './compact';

describe('formatCompact', () => {
  it('formats zero', () => {
    expect(formatCompact(0)).toBe('0');
  });

  it('keeps one trimmed decimal below 100', () => {
    expect(formatCompact(0.1)).toBe('0.1');
    expect(formatCompact(-0.1)).toBe('-0.1');
    expect(formatCompact(12.5)).toBe('12.5');
    expect(formatCompact(50)).toBe('50');
    expect(formatCompact(99.9)).toBe('99.9');
  });

  it('uses whole numbers from 100 until K/M/B', () => {
    expect(formatCompact(100)).toBe('100');
    expect(formatCompact(505)).toBe('505');
    expect(formatCompact(-200)).toBe('-200');
  });

  it('scales K/M/B with default one decimal and trim', () => {
    expect(formatCompact(1500)).toBe('1.5K');
    expect(formatCompact(2000)).toBe('2K');
  });

  it('applies COMPACT_BAR_END_OPTIONS only on K/M/B tiers', () => {
    expect(formatCompact(1500, COMPACT_BAR_END_OPTIONS)).toBe('1.50K');
    expect(formatCompact(0.1, COMPACT_BAR_END_OPTIONS)).toBe('0.1');
    expect(formatCompact(50, COMPACT_BAR_END_OPTIONS)).toBe('50');
  });
});

describe('formatSignedCompact', () => {
  it('prefixes small and compact magnitudes', () => {
    expect(formatSignedCompact(12.5)).toBe('+12.5');
    expect(formatSignedCompact(-12.5)).toBe('-12.5');
    expect(formatSignedCompact(1500)).toBe('+1.5K');
    expect(formatSignedCompact(-1500)).toBe('-1.5K');
    expect(formatSignedCompact(0)).toBe('0');
  });
});
