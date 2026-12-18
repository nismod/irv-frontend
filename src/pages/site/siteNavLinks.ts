import type { DocsNavNode } from '@/lib/mukhda/components/bespoke/site/docs/docsNavNode';
import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';
import { drawerParamHref } from '@/lib/pawehe/session/drawerParam';

import { docsKit } from '@/pages/docs/docsKit';
import {
  NATIONAL_DRAWER_IDS,
  nationalDrawerLabels,
  nationalDrawerParam,
  type NationalDrawerId,
} from '@/pages/national/catalogue/nationalDrawers';
import { PRODUCT_SURFACE_NAME } from '@/pages/site/productCopy';

/**
 * Metrics drawer leaves for one national base path (`/national` or
 * `/national/:iso3`). `pathname` stays `/national` for prefix active matching.
 * Queryless `/national` restores the last drawer, so Overview keeps
 * `?drawer=overview` on that entry. Country Overview stays off the query.
 */
export function metricsNavChildren(basePath: string): SiteNavLink[] {
  return NATIONAL_DRAWER_IDS.map((drawer) => metricsNavChild(basePath, drawer));
}

function metricsNavChild(basePath: string, drawer: NationalDrawerId): SiteNavLink {
  // Omit the default drawer only on a country path. `/national` must name Overview.
  const defaultDrawer = basePath === '/national' ? undefined : nationalDrawerParam.defaultValue;

  return {
    name: nationalDrawerLabels[drawer],
    pathname: '/national',
    href: drawerParamHref(basePath, drawer, defaultDrawer),
  };
}

/**
 * Documentation catalogue as mobile sheet children (the docs pages have no
 * mobile catalogue of their own). Exact matching keeps Overview (`/docs`) and
 * section indexes from lighting up on every page beneath them. Nodes without
 * an `href` lift their children a level.
 */
export function docsMobileNavChildren(tree: readonly DocsNavNode[]): SiteNavLink[] {
  return tree.flatMap((node) => {
    const children = node.children?.length ? docsMobileNavChildren(node.children) : undefined;
    if (node.href == null) {
      return children ?? [];
    }
    return [{ name: node.label, pathname: node.href, exact: true, children }];
  });
}

/**
 * Site nav. Map children match `/view/:view`. On desktop, Map and Metrics
 * labels link to their `href` and their dropdowns still open on hover; in the
 * mobile sheet they only open their children. Documentation is a plain link
 * on desktop and opens the docs catalogue in the mobile sheet.
 * Metrics children are drawer deep-links; rebuild hrefs with
 * `metricsNavChildren` when the country base changes (see `useSiteNavLinks`).
 */
export const siteNavLinks: SiteNavLink[] = [
  { name: 'Home', pathname: '/' },
  { name: 'About', pathname: '/about' },
  { name: 'Articles', pathname: '/articles' },
  {
    name: 'Map',
    pathname: '/view',
    href: '/view/hazard',
    children: [
      { name: 'Hazard', pathname: '/view/hazard' },
      { name: 'Exposure', pathname: '/view/exposure' },
      { name: 'Vulnerability', pathname: '/view/vulnerability' },
      { name: 'Risk', pathname: '/view/risk' },
      { name: 'Adaptation', pathname: '/view/adaptation' },
    ],
  },
  {
    name: PRODUCT_SURFACE_NAME,
    pathname: '/national',
    href: '/national?drawer=overview',
    children: metricsNavChildren('/national'),
  },
  { name: 'Sources', pathname: '/data' },
  { name: 'Downloads', pathname: '/downloads' },
  {
    name: 'Documentation',
    pathname: '/docs',
    mobileChildren: docsMobileNavChildren(docsKit.getDocsNavTree()),
  },
];
