import { TextLink } from '@/lib/mukhda/components/bespoke/link/TextLink';
import {
  siteChromeInnerClassName,
  siteChromePadXClassName,
} from '@/lib/mukhda/components/bespoke/site/chrome/siteChromePad';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type DocumentFooterLink =
  | { kind: 'brand'; href: string; label: string }
  | { kind: 'link'; href: string; label: string }
  | { kind: 'external'; href: string; label: string };

/** Original IRV document-footer strip. Stage routes omit this footer. */
const DOCUMENT_FOOTER_LINKS: readonly DocumentFooterLink[] = [
  { kind: 'brand', href: '/', label: 'GRI Risk Viewer' },
  { kind: 'link', href: '/about', label: 'About' },
  { kind: 'link', href: '/terms-of-use', label: 'Terms and Policies' },
  { kind: 'link', href: '/data', label: 'Data Sources' },
  { kind: 'external', href: 'https://github.com/nismod', label: 'GitHub' },
  { kind: 'external', href: 'https://opsis.eci.ox.ac.uk', label: 'OPSIS' },
];

/** House ink. Hover stays on the same colour; TextLink otherwise brightens. */
const footerInkClassName = 'text-[#222] hover:text-[#222]';

/**
 * Regular footer links: weight 400. MUI `Link` draws the underline at 40% of
 * primary (`#172617`).
 */
const footerLinkClassName = cn(
  footerInkClassName,
  'font-normal decoration-[color-mix(in_srgb,#172617_40%,transparent)]',
);

/**
 * Document-scroll footer for the original IRV link strip.
 * Mount on document routes only — not `/view/*` or `/national/*` stage shells.
 */
export function DocumentSiteFooter() {
  return (
    <footer className="border-t border-[#aca2a3] bg-background py-8 font-sans text-base font-normal tracking-[-1px] text-[#222]">
      <nav
        aria-label="Footer"
        className={cn(
          siteChromeInnerClassName,
          siteChromePadXClassName,
          'flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2',
        )}
      >
        {DOCUMENT_FOOTER_LINKS.map((link) => (
          <FooterLink key={link.href} link={link} />
        ))}
      </nav>
    </footer>
  );
}

function FooterLink({ link }: { link: DocumentFooterLink }) {
  if (link.kind === 'external') {
    return (
      <TextLink
        href={link.href}
        variant="external"
        flow="inline"
        underline
        className={footerLinkClassName}
      >
        {link.label}
      </TextLink>
    );
  }

  return (
    <TextLink
      href={link.href}
      flow="inline"
      underline={link.kind !== 'brand'}
      className={
        link.kind === 'brand' ? cn(footerInkClassName, 'font-semibold') : footerLinkClassName
      }
    >
      {link.label}
    </TextLink>
  );
}
