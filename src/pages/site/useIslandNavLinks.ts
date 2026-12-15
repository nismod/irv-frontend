import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';

import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';

import { islandNavLinks, metricsNavChildren } from '@/pages/site/islandNavLinks';

/** `/national` or `/national/:iso3` when the current path is under a country. */
export function nationalMetricsBasePath(pathname: string): string {
  const match = /^\/national\/([^/]+)/.exec(pathname);
  return match ? `/national/${match[1]}` : '/national';
}

function isMetricsNavBranch(link: SiteNavLink): boolean {
  return link.pathname === '/national' && (link.children?.length ?? 0) > 0;
}

/**
 * Island nav with Metrics drawer hrefs pointed at the current country base
 * when browsing `/national/:iso3`.
 */
export function useIslandNavLinks(): SiteNavLink[] {
  const { pathname } = useLocation();
  const metricsBase = nationalMetricsBasePath(pathname);

  return useMemo(
    () =>
      islandNavLinks.map((link) => {
        if (!isMetricsNavBranch(link)) {
          return link;
        }
        return {
          ...link,
          children: metricsNavChildren(metricsBase),
        };
      }),
    [metricsBase],
  );
}
