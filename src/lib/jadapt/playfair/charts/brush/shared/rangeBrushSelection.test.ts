import { scaleLinear } from '@visx/scale';
import { describe, expect, it } from 'vitest';

import {
  linearRangeToLabelPixels,
  resolveBandRangeBrushLabels,
  resolveLinearRangeBrushLabels,
} from './rangeBrushSelection';
import { createBandScale, resolveBandYears } from './utils/bands';

describe('linearRangeToLabelPixels', () => {
  it('maps a year range through the linear x scale', () => {
    const xScale = scaleLinear<number>({
      domain: [2018, 2024],
      range: [0, 600],
    });

    expect(linearRangeToLabelPixels([2020, 2022], xScale)).toEqual({
      startX: 200,
      endX: 400,
    });
  });
});

describe('resolveLinearRangeBrushLabels', () => {
  const xScale = scaleLinear<number>({
    domain: [2018, 2024],
    range: [0, 600],
  });

  it('uses snapped display extent when not dragging', () => {
    expect(
      resolveLinearRangeBrushLabels({
        previewLabelPixels: null,
        displayExtent: { x0: 2020, x1: 2022 },
        xScale,
      }),
    ).toEqual({
      labelPixels: { startX: 200, endX: 400 },
      rangeStart: 2020,
      rangeEnd: 2022,
    });
  });

  it('derives preview values from live handle pixels while dragging', () => {
    expect(
      resolveLinearRangeBrushLabels({
        previewLabelPixels: { startX: 210, endX: 390 },
        displayExtent: { x0: 2019, x1: 2023 },
        xScale,
      }),
    ).toEqual({
      labelPixels: { startX: 210, endX: 390 },
      rangeStart: 2020.1,
      rangeEnd: 2021.9,
    });
  });
});

describe('resolveBandRangeBrushLabels', () => {
  const bandYears = resolveBandYears([2018, 2022]);
  const xBand = createBandScale(bandYears, 500);

  it('uses band-aligned pixels at rest', () => {
    const result = resolveBandRangeBrushLabels({
      previewLabelPixels: null,
      displayExtent: { x0: 2019, x1: 2021 },
      xBand,
      bandYears,
    });

    expect(result.rangeStart).toBe(2019);
    expect(result.rangeEnd).toBe(2021);
    expect(result.labelPixels.startX).toBe(xBand('2019') ?? 0);
    expect(result.labelPixels.endX).toBe((xBand('2021') ?? 0) + xBand.bandwidth());
  });

  it('derives preview years from band positions while dragging', () => {
    const startX = xBand('2020') ?? 0;
    const endX = (xBand('2021') ?? 0) + xBand.bandwidth();

    expect(
      resolveBandRangeBrushLabels({
        previewLabelPixels: { startX, endX },
        displayExtent: { x0: 2018, x1: 2022 },
        xBand,
        bandYears,
      }),
    ).toEqual({
      labelPixels: { startX, endX },
      rangeStart: 2020,
      rangeEnd: 2021,
    });
  });
});
