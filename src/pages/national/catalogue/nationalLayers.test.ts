import { describe, expect, it } from 'vitest';

import { NATIONAL_LAYER_IDS, nationalLayersParam } from '@/pages/national/catalogue/nationalLayers';

describe('nationalLayersParam', () => {
  it('drops unpublished Indirect Impacts and fills the Risk default', () => {
    expect(nationalLayersParam.codec.parse(NATIONAL_LAYER_IDS.indirectImpacts)).toEqual(
      nationalLayersParam.defaultValue,
    );
  });

  it('keeps a published Risk layer when Indirect Impacts is also listed', () => {
    const parsed = nationalLayersParam.codec.parse(
      `${NATIONAL_LAYER_IDS.indirectImpacts},${NATIONAL_LAYER_IDS.directDamage}`,
    );

    expect(parsed).toContain(NATIONAL_LAYER_IDS.directDamage);
    expect(parsed).not.toContain(NATIONAL_LAYER_IDS.indirectImpacts);
  });
});
