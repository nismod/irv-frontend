import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';

/** Exact path match — leaf links in dropdowns and mobile accordion. */
export function isExactNavLink(pathname: string, linkPath: string) {
  return pathname === linkPath;
}

/** Prefix match for top-level routes; `/` is exact-only. */
export function isActiveNavLink(pathname: string, linkPath: string) {
  if (linkPath === '/') {
    return pathname === '/';
  }

  return pathname === linkPath || pathname.startsWith(`${linkPath}/`);
}

export function isNavBranchActive(pathname: string, link: SiteNavLink) {
  if (link.openInNewTab) {
    return false;
  }

  if (isActiveNavLink(pathname, link.pathname)) {
    return true;
  }

  return link.children?.some((child) => isExactNavLink(pathname, child.pathname)) ?? false;
}

export function getActiveBranchPathnames(navLinks: SiteNavLink[], pathname: string) {
  return navLinks
    .filter((link) => link.children?.length && isNavBranchActive(pathname, link))
    .map((link) => link.pathname);
}

/** Anchor destination. `href` overrides `pathname` when the click target is not the active path. */
export function getNavHref(link: SiteNavLink) {
  return link.href ?? link.pathname;
}

export function getLinkProps(link: SiteNavLink) {
  return link.openInNewTab ? { target: '_blank', rel: 'noreferrer noopener' } : undefined;
}

export function getLinkAriaLabel(link: SiteNavLink) {
  return link.openInNewTab ? `${link.name} (opens in new tab)` : undefined;
}
