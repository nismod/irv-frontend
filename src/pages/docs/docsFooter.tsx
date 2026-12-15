import type { ReactNode } from 'react';

import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import type { SiteFooterColumn } from '@/lib/mukhda/components/bespoke/site/footer/SiteFooter';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { PRODUCT_SURFACE_NAME } from '@/pages/site/productCopy';

/**
 * Footer columns for document-scroll island routes that mount `SiteFooter`.
 * Project strip — not a second primary nav.
 */
export const DOCS_FOOTER_COLUMNS: readonly SiteFooterColumn[] = [
  {
    title: 'Project',
    links: [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About' },
      { href: '/articles', label: 'Articles' },
      { href: '/docs', label: 'Documentation' },
      { href: '/national', label: PRODUCT_SURFACE_NAME },
    ],
  },
  {
    title: 'Links',
    links: [
      { href: '/terms-of-use', label: 'Terms and Policies' },
      { href: '/data', label: 'Data Sources' },
      { href: 'https://github.com/nismod', label: 'GitHub', external: true },
      { href: 'https://opsis.eci.ox.ac.uk', label: 'OPSIS', external: true },
    ],
  },
];

/** Footer copyright line. */
export function DocsFooterLegal(): ReactNode {
  return (
    <a
      href="https://www.eci.ox.ac.uk/research/infrastructure-systems"
      className={cn(
        siteFocusRingClassName,
        'underline-offset-2 hover:text-foreground hover:underline',
      )}
      target="_blank"
      rel="noreferrer noopener"
    >
      © 2026 University of Oxford
    </a>
  );
}
