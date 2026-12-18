import { ExternalLink } from 'lucide-react';
import type { ReactNode } from 'react';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import { textLinkIconClassName } from '@/lib/mukhda/components/bespoke/link/textLinkStyles';
import {
  siteChromeInnerClassName,
  siteChromePadXClassName,
} from '@/lib/mukhda/components/bespoke/site/chrome/siteChromePad';
import { siteChromeTextLinkClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteChromeTextLinkClassName';
import {
  siteChromeLabelType,
  siteChromeLinkType,
} from '@/lib/mukhda/components/bespoke/site/chrome/siteChromeType';
import {
  SiteFooterSponsors,
  type SiteFooterSponsor,
} from '@/lib/mukhda/components/bespoke/site/footer/SiteFooterSponsors';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

export type { SiteFooterSponsor };

/** One link in a footer column. */
export type SiteFooterLink = {
  href: string;
  label: string;
  /**
   * Opens in a new tab when true. Draws a trailing external mark so the
   * column label stays left-aligned. Footer columns stay chrome text.
   */
  external?: boolean;
};

/** Labeled group of links in the footer grid. */
export type SiteFooterColumn = {
  title: string;
  links: readonly SiteFooterLink[];
};

type SiteFooterProps = {
  columns?: readonly SiteFooterColumn[];
  /**
   * Attribution marks (variable count). Shared max height keeps mixed aspect
   * ratios even. Flush-end beside columns when they fit; centered when the
   * cluster is alone on its own row; marks may wrap inside the cluster on
   * narrow viewports. Always above legal.
   */
  sponsors?: readonly SiteFooterSponsor[];
  /** Copyright / legal line — always full-width under the primary block. */
  legal?: ReactNode;
  className?: string;
};

/**
 * Site footer: link columns + optional sponsors, then legal.
 *
 * Primary layout is **content-driven wrap** (any column / mark count — no
 * fixed `lg`/`xl` split):
 * - Link columns are one `w-max max-w-full` wrap row from an `11rem` floor,
 *   so the row wraps when that unwrapped width cannot fit. Sponsors still
 *   drop first when the full column row fits beside them.
 * - Sponsors ({@link SiteFooterSponsors}): flush-end when sharing a row with
 *   columns; **centered** (`mx-auto`, not `w-full`) when the cluster drops to
 *   its own row so it can return beside columns when width returns; marks may
 *   wrap inside the cluster on phone instead of overflowing.
 * - Legal stays full-width under that block.
 *
 * Full-bleed band (border/background). Inner content uses
 * {@link siteChromeInnerClassName} + {@link siteChromePadXClassName} — default
 * `--muk-chrome-max-width: none` stays flush; apps may set a column width.
 * Vertical pad stays `py-16`. Type steps from `siteChromeType`.
 * Mounting is product-owned: `SiteLayout` `footer` slot, a sticky-footer column
 * inside `main`, and/or `DocsShell`’s `footer` prop.
 */
export function SiteFooter({ columns = [], sponsors = [], legal, className }: SiteFooterProps) {
  const hasColumns = columns.length > 0;
  const hasSponsors = sponsors.length > 0;

  return (
    <footer className={cn('border-t border-border bg-background py-16', className)}>
      <div
        className={cn(
          siteChromeInnerClassName,
          siteChromePadXClassName,
          'flex flex-col gap-(--muk-size-space-xl)',
        )}
      >
        {hasColumns || hasSponsors ? (
          <div className="flex flex-wrap items-start gap-x-8 gap-y-(--muk-size-space-xl) md:gap-x-12 xl:gap-x-16">
            {hasColumns ? (
              <div className="flex w-max max-w-full min-w-0 flex-wrap gap-x-8 gap-y-(--muk-size-space-lg) md:gap-x-12 xl:gap-x-16">
                {columns.map((column) => (
                  <div
                    key={column.title}
                    className="flex min-w-[11rem] max-w-full flex-col gap-(--muk-size-space-sm)"
                  >
                    <p className={typeClassName(siteChromeLabelType)}>{column.title}</p>
                    <ul className="flex flex-col gap-(--muk-size-space-xs)">
                      {column.links.map((link) => (
                        <li key={`${column.title}-${link.label}-${link.href}`}>
                          <FooterLink link={link} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}

            {hasSponsors ? (
              <SiteFooterSponsors sponsors={sponsors} withColumns={hasColumns} />
            ) : null}
          </div>
        ) : null}

        {legal != null ? (
          <div className={cn(typeClassName(siteChromeLinkType), 'text-center')}>{legal}</div>
        ) : null}
      </div>
    </footer>
  );
}

function FooterLink({ link }: { link: SiteFooterLink }) {
  const className = cn(typeClassName(siteChromeLinkType), siteChromeTextLinkClassName);

  if (link.external) {
    return (
      <a
        href={link.href}
        className={cn(className, 'inline-flex items-center gap-[0.2em]')}
        target="_blank"
        rel="noreferrer noopener"
      >
        {link.label}
        {/* Lucide ExternalLink sits low in its canvas. */}
        <ExternalLink
          aria-hidden
          className={textLinkIconClassName({
            flow: 'row',
            className: '-translate-y-[1.5px]',
          })}
        />
      </a>
    );
  }

  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}
