import { useLayoutEffect, useRef, useState } from 'react';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import { siteSponsorMarkLinkClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteSponsorMarkLinkClassName';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Institution / sponsor mark for the footer attribution band.
 * Product apps own the image assets and supply `src` / `href` / `alt`.
 * Not navigation — keep link columns separate.
 *
 * Theme: `src` is the light-background mark. Optional `srcDark` swaps via the
 * document `.dark` class (two imgs, no CSS invert — keeps multi-colour brands).
 */
export type SiteFooterSponsor = {
  href: string;
  /** Mark for light backgrounds (or the only mark when `srcDark` is omitted). */
  src: string;
  /**
   * Mark for dark backgrounds. When set, shown under `.dark`; `src` is hidden.
   */
  srcDark?: string;
  /** Accessible name for the institution mark. */
  alt: string;
  /**
   * Opens in a new tab when true.
   * Defaults to true (institution sites are typically off-product).
   */
  external?: boolean;
  /**
   * Optional Tailwind classes for the mark `<img>` (height / max-width).
   * Merged over the default compact mark size when set.
   */
  imgClassName?: string;
};

type SiteFooterSponsorsProps = {
  sponsors: readonly SiteFooterSponsor[];
  /**
   * When true, assume a columns group may share the row (initial paint uses
   * end-align until layout measurement runs — avoids a center→end flash).
   */
  withColumns?: boolean;
};

/**
 * Sponsor mark cluster for {@link SiteFooter}.
 *
 * Alignment is content-driven (ResizeObserver on the flex parent):
 * - Sharing a row with link columns → `ms-auto` + end-align (flush trailing edge).
 * - Alone on its own flex line → `mx-auto` + center (branding row).
 *   Do **not** use `w-full` when alone — that forces a full flex line forever
 *   and prevents the cluster from returning beside columns when the viewport
 *   widens again.
 *
 * Marks may wrap inside the cluster when tight; they must not overflow the
 * viewport (`max-w-full`).
 */
export function SiteFooterSponsors({ sponsors, withColumns = false }: SiteFooterSponsorsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  /** True when this cluster sits on its own flex line (no columns beside it). */
  const [aloneOnRow, setAloneOnRow] = useState(!withColumns);

  useLayoutEffect(() => {
    const list = listRef.current;
    const parent = list?.parentElement;
    if (list == null || parent == null) {
      return;
    }

    const update = () => {
      const sibling = list.previousElementSibling;
      if (!(sibling instanceof HTMLElement)) {
        setAloneOnRow(true);
        return;
      }
      // Own flex line once we clear the bottom of the columns group.
      setAloneOnRow(list.offsetTop >= sibling.offsetTop + sibling.offsetHeight - 1);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(parent);
    observer.observe(list);
    if (list.previousElementSibling instanceof HTMLElement) {
      observer.observe(list.previousElementSibling);
    }
    return () => observer.disconnect();
  }, [sponsors, withColumns]);

  return (
    <ul
      ref={listRef}
      className={cn(
        'flex max-w-full flex-wrap items-center gap-x-2 gap-y-2 sm:gap-x-2.5 md:gap-x-3',
        aloneOnRow ? 'mx-auto justify-center' : 'ms-auto justify-end',
      )}
    >
      {sponsors.map((sponsor) => (
        <li key={`${sponsor.href}-${sponsor.alt}`} className="shrink-0">
          <SponsorMark sponsor={sponsor} />
        </li>
      ))}
    </ul>
  );
}

/** Linked institution mark — native img so Storybook and apps stay simple. */
function SponsorMark({ sponsor }: { sponsor: SiteFooterSponsor }) {
  const external = sponsor.external !== false;
  const className = cn(siteFocusRingClassName, siteSponsorMarkLinkClassName);

  if (external) {
    return (
      <a href={sponsor.href} className={className} target="_blank" rel="noreferrer noopener">
        <SponsorImages sponsor={sponsor} />
      </a>
    );
  }

  return (
    <Link href={sponsor.href} className={className}>
      <SponsorImages sponsor={sponsor} />
    </Link>
  );
}

/** Default mark size — compact enough for multi-sponsor rows. */
const DEFAULT_SPONSOR_IMG_CLASS_NAME = 'h-8 w-auto object-contain sm:h-10 md:h-12';

/**
 * One or two marks: light `src`, optional `srcDark` toggled with Tailwind
 * `dark:` (class strategy — not `prefers-color-scheme`).
 */
function SponsorImages({ sponsor }: { sponsor: SiteFooterSponsor }) {
  const imgClassName = cn(DEFAULT_SPONSOR_IMG_CLASS_NAME, sponsor.imgClassName);

  if (sponsor.srcDark == null) {
    return <img src={sponsor.src} alt={sponsor.alt} className={imgClassName} />;
  }

  return (
    <>
      <img src={sponsor.src} alt={sponsor.alt} className={cn(imgClassName, 'dark:hidden')} />
      {/* Decorative twin for dark theme; light img keeps the accessible name. */}
      <img
        src={sponsor.srcDark}
        alt=""
        aria-hidden
        className={cn(imgClassName, 'hidden dark:block')}
      />
    </>
  );
}
