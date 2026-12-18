/**
 * Metrics nav hrefs. No UI.
 *
 * `/national` Overview names `drawer=overview` so a Home round-trip
 * opens Overview. Country Overview stays off the query, matching the
 * default drawer URL.
 */
import { describe, expect, it } from 'vitest';

import { metricsNavChildren } from '@/pages/site/siteNavLinks';

function hrefFor(basePath: string, name: string): string {
  const href = metricsNavChildren(basePath).find((link) => link.name === name)?.href;
  if (href == null) {
    throw new Error(`Missing Metrics nav href for ${name}`);
  }
  return href;
}

describe('metricsNavChildren', () => {
  it('names Overview on the /national entry', () => {
    expect(hrefFor('/national', 'Overview')).toBe('/national?drawer=overview');
    expect(hrefFor('/national', 'Hazard')).toBe('/national?drawer=hazard');
  });

  it('leaves country Overview off the query and keeps Hazard named', () => {
    expect(hrefFor('/national/ken', 'Overview')).toBe('/national/ken');
    expect(hrefFor('/national/ken', 'Hazard')).toBe('/national/ken?drawer=hazard');
  });
});
