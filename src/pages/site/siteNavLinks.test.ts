/**
 * Metrics nav hrefs. No UI.
 *
 * `/national` Overview names `drawer=overview` so a Home round-trip
 * opens Overview. Country Overview stays off the query, matching the
 * default drawer URL.
 */
import { describe, expect, it } from 'vitest';

import {
  getActiveBranchPathnames,
  isNavLeafActive,
} from '@/lib/mukhda/components/bespoke/site/nav/siteNavUtils';

import { docsMobileNavChildren, metricsNavChildren, siteNavLinks } from '@/pages/site/siteNavLinks';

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

describe('docsMobileNavChildren', () => {
  const tree = [
    { id: 'documentation', label: 'Overview', href: '/docs' },
    {
      id: 'guide',
      label: 'Guide',
      href: '/docs/guide',
      children: [{ id: 'glossary', label: 'Glossary', href: '/docs/guide/glossary' }],
    },
    {
      id: 'group',
      label: 'Unlinked group',
      children: [{ id: 'faq', label: 'FAQ', href: '/docs/faq' }],
    },
  ];
  const links = docsMobileNavChildren(tree);

  it('keeps the tree and lifts unlinked groups', () => {
    expect(links.map((link) => link.name)).toEqual(['Overview', 'Guide', 'FAQ']);
    expect(links[1].children?.map((link) => link.pathname)).toEqual(['/docs/guide/glossary']);
  });

  it('marks only the exact page current', () => {
    const [overview, guide] = links;
    expect(isNavLeafActive('/docs/guide/glossary', '', overview, links)).toBe(false);
    expect(isNavLeafActive('/docs/guide/glossary', '', guide, links)).toBe(false);
    expect(isNavLeafActive('/docs/guide', '', guide, links)).toBe(true);
  });
});

describe('site nav Documentation entry', () => {
  it('opens its mobile branch on a docs page and stays a desktop link', () => {
    const docs = siteNavLinks.find((link) => link.pathname === '/docs');
    expect(docs?.children).toBeUndefined();
    expect(docs?.mobileChildren?.[0]).toMatchObject({ name: 'Overview', pathname: '/docs' });
    expect(getActiveBranchPathnames(siteNavLinks, '/docs/guide/glossary', '')).toContain('/docs');
  });
});
