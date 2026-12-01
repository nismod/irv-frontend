import { describe, expect, it } from 'vitest';

import { scaleBand } from '@/lib/playfair/charts/shared/visxComposedExports';

import {
  bandEdgeX,
  bandRangeToPixels,
  createBandScale,
  resolveBandYears,
  yearAtPixel,
} from './bands';

describe('resolveBandYears', () => {
  it('uses every integer year across fullRange', () => {
    expect(resolveBandYears([2016, 2024])).toEqual([
      2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024,
    ]);
  });

  it('includes years missing from catalog snap targets', () => {
    expect(resolveBandYears([2016, 2020])).toEqual([2016, 2017, 2018, 2019, 2020]);
  });
});

describe('bandRangeToPixels', () => {
  it('maps a year range to band start and end pixels', () => {
    const xBand = createBandScale([2018, 2019, 2020], 300);

    expect(bandRangeToPixels([2018, 2020], xBand)).toEqual({
      startX: xBand('2018') ?? 0,
      endX: (xBand('2020') ?? 0) + xBand.bandwidth(),
    });
  });
});

describe('bandEdgeX', () => {
  it('returns start and end edges for a band year', () => {
    const xBand = scaleBand<string>().domain(['2018', '2019']).range([0, 100]).padding(0);

    expect(bandEdgeX(2018, xBand, 'start')).toBe(0);
    expect(bandEdgeX(2018, xBand, 'end')).toBe(50);
  });
});

describe('yearAtPixel', () => {
  it('returns the band year under a pixel', () => {
    const bandYears = [2018, 2019, 2020];
    const xBand = createBandScale(bandYears, 300);
    const center = (xBand('2019') ?? 0) + xBand.bandwidth() / 2;

    expect(yearAtPixel(center, bandYears, xBand)).toBe(2019);
  });
});
