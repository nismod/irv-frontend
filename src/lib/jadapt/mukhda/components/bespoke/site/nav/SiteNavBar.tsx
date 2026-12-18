import { Menu } from 'lucide-react';
import { Fragment, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import { siteBrandLinkClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteBrandLinkClassName';
import {
  siteChromeInnerClassName,
  siteChromePadXClassName,
} from '@/lib/mukhda/components/bespoke/site/chrome/siteChromePad';
import {
  getDesktopNavLinkClassName,
  getMobileNavLinkClassName,
  mobileNavAccordionClassName,
  mobileNavAccordionContentClassName,
  mobileNavAccordionItemClassName,
  mobileNavAccordionTriggerClassName,
  mobileNavSheetContentClassName,
  siteDesktopNavMenuClassName,
  siteDesktopNavMenuContentClassName,
  siteDesktopNavMenuLinkClassName,
} from '@/lib/mukhda/components/bespoke/site/nav/siteNavChrome';
import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';
import {
  getActiveBranchPathnames,
  getLinkAriaLabel,
  getLinkProps,
  getNavHref,
  isActiveNavLink,
  isNavBranchActive,
  isNavLeafActive,
  mobileNavLink,
} from '@/lib/mukhda/components/bespoke/site/nav/siteNavUtils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/lib/mukhda/components/shadcn/accordion';
import { Button } from '@/lib/mukhda/components/shadcn/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/lib/mukhda/components/shadcn/navigation-menu';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/lib/mukhda/components/shadcn/sheet';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type SiteNavBarProps = {
  brand: ReactNode;
  navLinks: SiteNavLink[];
  themeToggle?: ReactNode;
  /**
   * Wordmark / brand link target. Defaults to `/`.
   * Product apps should pass the shared home href (e.g. `SITE_HOME_HREF`).
   */
  brandHref?: string;
};

type SiteDesktopNavItemProps = {
  link: SiteNavLink;
  pathname: string;
  search: string;
};

function SiteDesktopNavItem({ link, pathname, search }: SiteDesktopNavItemProps) {
  if (link.children?.length) {
    const siblings = link.children;
    const isActive = isNavBranchActive(pathname, search, link);

    return (
      <NavigationMenuItem value={link.pathname}>
        <NavigationMenuTrigger
          className={getDesktopNavLinkClassName(isActive)}
          aria-current={isActive ? 'true' : undefined}
          {...(link.href && {
            // Label navigates on click; hover and ArrowDown still open the dropdown.
            render: <Link href={link.href} {...getLinkProps(link)} />,
            nativeButton: false,
          })}
        >
          {link.name}
        </NavigationMenuTrigger>
        <NavigationMenuContent className={siteDesktopNavMenuContentClassName}>
          <ul className="flex flex-col gap-0.5">
            {siblings.map((child) => {
              const childActive = isNavLeafActive(pathname, search, child, siblings);
              const href = getNavHref(child);

              return (
                <li key={href}>
                  <NavigationMenuLink
                    render={<Link href={href} {...getLinkProps(child)} />}
                    active={childActive}
                    className={siteDesktopNavMenuLinkClassName}
                    aria-label={getLinkAriaLabel(child)}
                  >
                    {child.name}
                  </NavigationMenuLink>
                </li>
              );
            })}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  const isActive = isActiveNavLink(pathname, link.pathname);

  return (
    <NavigationMenuItem>
      <NavigationMenuLink
        render={<Link href={getNavHref(link)} {...getLinkProps(link)} />}
        className={getDesktopNavLinkClassName(isActive)}
        aria-current={isActive ? 'page' : undefined}
        aria-label={getLinkAriaLabel(link)}
      >
        {link.name}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
}

type SiteDesktopNavProps = {
  navLinks: SiteNavLink[];
  pathname: string;
  search: string;
};

function SiteDesktopNav({ navLinks, pathname, search }: SiteDesktopNavProps) {
  const [openValue, setOpenValue] = useState<string | null>(null);

  return (
    <NavigationMenu
      className={siteDesktopNavMenuClassName}
      value={openValue}
      onValueChange={setOpenValue}
    >
      <NavigationMenuList>
        {navLinks.map((link) => (
          <SiteDesktopNavItem key={link.pathname} link={link} pathname={pathname} search={search} />
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

type SiteMobileNavProps = {
  navLinks: SiteNavLink[];
  pathname: string;
  search: string;
  onNavigate?: () => void;
};

function SiteMobileNav({ navLinks, pathname, search, onNavigate }: SiteMobileNavProps) {
  const [openBranches, setOpenBranches] = useState<string[]>(() =>
    getActiveBranchPathnames(navLinks, pathname, search),
  );

  return (
    <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-2">
      {navLinks.map(mobileNavLink).map((link) => {
        if (link.children?.length) {
          const siblings = link.children;
          const branchActive = isNavBranchActive(pathname, search, link);
          const isOpen = openBranches.includes(link.pathname);

          return (
            <Accordion
              key={link.pathname}
              className={mobileNavAccordionClassName}
              value={isOpen ? [link.pathname] : []}
              onValueChange={(value) => {
                const open = value.includes(link.pathname);
                setOpenBranches((current) =>
                  open
                    ? current.includes(link.pathname)
                      ? current
                      : [...current, link.pathname]
                    : current.filter((item) => item !== link.pathname),
                );
              }}
            >
              <AccordionItem value={link.pathname} className={mobileNavAccordionItemClassName}>
                <AccordionTrigger
                  className={cn(
                    mobileNavAccordionTriggerClassName,
                    branchActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                  )}
                  aria-current={branchActive ? 'true' : undefined}
                >
                  <span className="min-w-0 flex-1 truncate">{link.name}</span>
                </AccordionTrigger>
                <AccordionContent className={mobileNavAccordionContentClassName}>
                  <SiteMobileNavChildren
                    links={siblings}
                    depth={1}
                    pathname={pathname}
                    search={search}
                    onNavigate={onNavigate}
                  />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          );
        }

        const isActive = isActiveNavLink(pathname, link.pathname);

        return (
          <Link
            key={link.pathname}
            href={getNavHref(link)}
            className={cn(getMobileNavLinkClassName(isActive, 'top'), 'border-b border-border')}
            aria-current={isActive ? 'page' : undefined}
            aria-label={getLinkAriaLabel(link)}
            onClick={() => onNavigate?.()}
            {...getLinkProps(link)}
          >
            <span className="truncate">{link.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}

type SiteMobileNavChildrenProps = {
  links: SiteNavLink[];
  depth: number;
  pathname: string;
  search: string;
  onNavigate?: () => void;
};

/** Child links in the mobile sheet; nested `children` follow, indented a step. */
function SiteMobileNavChildren({
  links,
  depth,
  pathname,
  search,
  onNavigate,
}: SiteMobileNavChildrenProps) {
  return links.map((child) => {
    const childActive = isNavLeafActive(pathname, search, child, links);
    const href = getNavHref(child);

    return (
      <Fragment key={href}>
        <Link
          href={href}
          className={getMobileNavLinkClassName(childActive, 'child', depth)}
          aria-current={childActive ? 'page' : undefined}
          onClick={() => onNavigate?.()}
          {...getLinkProps(child)}
        >
          {child.name}
        </Link>
        {child.children?.length ? (
          <SiteMobileNavChildren
            links={child.children}
            depth={depth + 1}
            pathname={pathname}
            search={search}
            onNavigate={onNavigate}
          />
        ) : null}
      </Fragment>
    );
  });
}

/** Site header with brand slot, nav links, mobile sheet menu, and theme toggle slot. */
export function SiteNavBar({ brand, navLinks, themeToggle, brandHref = '/' }: SiteNavBarProps) {
  const { pathname, search } = useLocation();
  const locationKey = `${pathname}${search}`;
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [prevLocationKey, setPrevLocationKey] = useState(locationKey);

  if (locationKey !== prevLocationKey) {
    setPrevLocationKey(locationKey);
    setMobileNavOpen(false);
  }

  return (
    <header
      data-site-header
      className="sticky top-0 z-50 flex h-(--muk-header-height) w-full shrink-0 items-center border-b border-border border-t-(length:--muk-shell-navbar-accent-width) border-t-(--muk-shell-navbar-accent) bg-(--muk-shell-navbar-bg)"
    >
      <div
        className={cn(
          siteChromeInnerClassName,
          siteChromePadXClassName,
          'flex min-h-(--muk-header-height) items-center gap-4',
        )}
      >
        <Link href={brandHref} className={siteBrandLinkClassName}>
          {brand}
        </Link>

        <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2 md:gap-3">
          <nav
            aria-label="Primary"
            className="hidden min-w-0 max-w-full items-center gap-1 overflow-x-auto md:flex"
          >
            <SiteDesktopNav
              key={locationKey}
              navLinks={navLinks}
              pathname={pathname}
              search={search}
            />
          </nav>

          {themeToggle}

          <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger
              className="md:hidden"
              render={
                <Button
                  type="button"
                  variant="plain"
                  size="icon-lg"
                  className="rounded-none text-foreground"
                />
              }
            >
              <Menu className="size-5" />
              <span className="sr-only">Open site navigation</span>
            </SheetTrigger>
            <SheetContent
              side="right"
              data-site-nav-sheet
              className={mobileNavSheetContentClassName}
            >
              <SheetTitle className="sr-only">Site navigation</SheetTitle>
              <SiteMobileNav
                key={locationKey}
                navLinks={navLinks}
                pathname={pathname}
                search={search}
                onNavigate={() => setMobileNavOpen(false)}
              />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
