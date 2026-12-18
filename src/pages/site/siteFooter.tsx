import { siteChromeTextLinkClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteChromeTextLinkClassName';
import type {
  SiteFooterColumn,
  SiteFooterSponsor,
} from '@/lib/mukhda/components/bespoke/site/footer/SiteFooter';

import { PRODUCT_SURFACE_NAME } from '@/pages/site/productCopy';

/**
 * ECI Infrastructure Systems — sponsor mark link and footer copyright target.
 * Keep one const so legal + sponsors stay in sync.
 */
const ECI_INFRASTRUCTURE_SYSTEMS_HREF = 'https://www.eci.ox.ac.uk/research/infrastructure-systems';

/** University of Oxford home — second footer mark (dark-blue square in the ECI lockup). */
const UNIVERSITY_OF_OXFORD_HREF = 'https://www.ox.ac.uk/';

/** Square mark size for the two ECI lockup crops in the footer. */
const FOOTER_SPONSOR_SQUARE_IMG_CLASS_NAME =
  'h-14 w-14 object-contain sm:h-16 sm:w-16 md:h-20 md:w-20';

/**
 * Footer columns for document-scroll island routes that mount `SiteFooter`.
 * Explore / Resources / Project groups — not a second primary nav. Home stays
 * on the wordmark. Stage navigation stays in the header; stage routes omit
 * this footer.
 */
export const SITE_FOOTER_COLUMNS: readonly SiteFooterColumn[] = [
  {
    title: 'Explore',
    links: [
      { href: '/view/hazard', label: 'Map' },
      { href: '/national', label: PRODUCT_SURFACE_NAME },
      { href: '/data', label: 'Sources' },
      { href: '/downloads', label: 'Downloads' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '/docs', label: 'Documentation' },
      { href: '/docs/guide', label: 'Guide' },
      { href: '/articles', label: 'Articles' },
    ],
  },
  {
    title: 'Project',
    links: [
      { href: '/about', label: 'About' },
      { href: '/terms-of-use', label: 'Terms and Policies' },
      { href: 'https://github.com/nismod', label: 'GitHub', external: true },
      { href: 'https://opsis.eci.ox.ac.uk', label: 'OPSIS', external: true },
    ],
  },
];

/**
 * Institution marks for the footer attribution band.
 * Both squares come from the official ECI lockup SVG (cropped, no wordmark,
 * no backing plate). White crest/letterforms on each; same asset in light and
 * dark mode — coloured fields already contrast on both themes.
 */
export const SITE_FOOTER_SPONSORS: readonly SiteFooterSponsor[] = [
  {
    href: ECI_INFRASTRUCTURE_SYSTEMS_HREF,
    src: '/brands/eci.svg',
    alt: 'Environmental Change Institute',
    imgClassName: FOOTER_SPONSOR_SQUARE_IMG_CLASS_NAME,
  },
  {
    href: UNIVERSITY_OF_OXFORD_HREF,
    src: '/brands/oxford.svg',
    alt: 'University of Oxford',
    imgClassName: FOOTER_SPONSOR_SQUARE_IMG_CLASS_NAME,
  },
];

/**
 * Footer copyright — full line links to the ECI Infrastructure Systems group.
 * Chrome text link: brighten on hover, no underline.
 */
export function SiteFooterLegal() {
  return (
    <a
      href={ECI_INFRASTRUCTURE_SYSTEMS_HREF}
      className={siteChromeTextLinkClassName}
      target="_blank"
      rel="noreferrer noopener"
    >
      © 2026 University of Oxford
    </a>
  );
}
