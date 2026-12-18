import type { ReactNode } from 'react';

import { SiteNavBar } from '@/lib/mukhda/components/bespoke/site/nav/SiteNavBar';
import type { SiteNavLink } from '@/lib/mukhda/components/bespoke/site/nav/siteNavLink';

type SiteLayoutProps = {
  children: ReactNode;
  navLinks: SiteNavLink[];
  brand: ReactNode;
  themeToggle?: ReactNode;
  footer?: ReactNode;
  /** Forwards to `SiteNavBar` — product apps pass the shared home href. */
  brandHref?: string;
};

/**
 * Page shell with SiteNavBar, main content region, and optional footer slot.
 *
 * Paints `bg-background text-foreground` on the shell so light/dark follow
 * mukhda tokens even when a host app (e.g. MUI CssBaseline) keeps `body`
 * on a fixed palette.
 *
 * Sticky footer when `footer` is passed here (sibling of `main` under
 * `min-h-screen`). Map/stage apps often omit it on the root layout and mount
 * `SiteFooter` inside a document route group instead — that inner layout must
 * itself be a `flex-1` column so short pages still pin the footer. Pass
 * `footer` here for fully site-wide chrome.
 */
export function SiteLayout({
  children,
  navLinks,
  brand,
  themeToggle,
  footer,
  brandHref,
}: SiteLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteNavBar
        brand={brand}
        brandHref={brandHref}
        navLinks={navLinks}
        themeToggle={themeToggle}
      />
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
      {footer}
    </div>
  );
}
