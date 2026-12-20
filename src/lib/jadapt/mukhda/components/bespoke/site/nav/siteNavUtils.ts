import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';

/** Split `href` into pathname + search (search includes a leading `?` when present). */
export function splitNavHref(href: string): { pathname: string; search: string } {
  const questionIndex = href.indexOf('?');
  if (questionIndex === -1) {
    return { pathname: href, search: '' };
  }
  return {
    pathname: href.slice(0, questionIndex),
    search: href.slice(questionIndex),
  };
}

/** Prefix match for top-level routes; `/` is exact-only. */
export function isActiveNavLink(pathname: string, linkPath: string) {
  if (linkPath === '/') {
    return pathname === '/';
  }

  return pathname === linkPath || pathname.startsWith(`${linkPath}/`);
}

function hrefSearchParams(href: string): URLSearchParams {
  return new URLSearchParams(splitNavHref(href).search);
}

function pathMatchesLeaf(pathname: string, link: SiteNavLink, hrefPath: string): boolean {
  if (pathname === hrefPath) {
    return true;
  }
  if (link.exact) {
    return false;
  }
  return hrefPath === link.pathname && isActiveNavLink(pathname, link.pathname);
}

function hrefParamsMatchCurrent(href: string, search: string): boolean {
  const wanted = hrefSearchParams(href);
  if (wanted.size === 0) {
    return true;
  }
  const current = new URLSearchParams(search);
  for (const [key, value] of wanted) {
    if (current.get(key) !== value) {
      return false;
    }
  }
  return true;
}

/**
 * Leaf active state for dropdown / mobile accordion children.
 * Supports path-only hrefs and query hrefs (`?drawer=`). When `href` has no
 * search, the leaf wins only if no sibling with a non-empty search is a
 * stronger param match (Overview vs `?drawer=hazard`).
 */
export function isNavLeafActive(
  pathname: string,
  search: string,
  link: SiteNavLink,
  siblings: readonly SiteNavLink[] = [],
): boolean {
  if (link.openInNewTab) {
    return false;
  }

  const href = getNavHref(link);
  const { pathname: hrefPath } = splitNavHref(href);
  if (!pathMatchesLeaf(pathname, link, hrefPath)) {
    return false;
  }

  const wanted = hrefSearchParams(href);
  if (wanted.size > 0) {
    return hrefParamsMatchCurrent(href, search);
  }

  const siblingTakesSearch = siblings.some((sibling) => {
    if (sibling === link || sibling.openInNewTab) {
      return false;
    }
    const siblingHref = getNavHref(sibling);
    if (hrefSearchParams(siblingHref).size === 0) {
      return false;
    }
    const { pathname: siblingPath } = splitNavHref(siblingHref);
    return (
      pathMatchesLeaf(pathname, sibling, siblingPath) && hrefParamsMatchCurrent(siblingHref, search)
    );
  });

  return !siblingTakesSearch;
}

export function isNavBranchActive(pathname: string, search: string, link: SiteNavLink) {
  if (link.openInNewTab) {
    return false;
  }

  if (isActiveNavLink(pathname, link.pathname)) {
    return true;
  }

  const siblings = link.children ?? [];
  return siblings.some(
    (child) =>
      isNavLeafActive(pathname, search, child, siblings) ||
      isNavBranchActive(pathname, search, child),
  );
}

/** The link as the mobile sheet shows it: `mobileChildren` in place of `children`. */
export function mobileNavLink(link: SiteNavLink): SiteNavLink {
  return link.mobileChildren ? { ...link, children: link.mobileChildren } : link;
}

export function getActiveBranchPathnames(
  navLinks: SiteNavLink[],
  pathname: string,
  search: string,
) {
  return navLinks
    .map(mobileNavLink)
    .filter((link) => link.children?.length && isNavBranchActive(pathname, search, link))
    .map((link) => link.pathname);
}

/** Anchor destination. `href` overrides `pathname` when the click target differs. */
export function getNavHref(link: SiteNavLink) {
  return link.href ?? link.pathname;
}

export function getLinkProps(link: SiteNavLink) {
  return link.openInNewTab ? { target: '_blank', rel: 'noreferrer noopener' } : undefined;
}

export function getLinkAriaLabel(link: SiteNavLink) {
  return link.openInNewTab ? `${link.name} (opens in new tab)` : undefined;
}
