import { ChevronLeft, ChevronRight } from 'lucide-react';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import {
  siteChromeLabelType,
  siteChromeLinkType,
} from '@/lib/mukhda/components/bespoke/site/chrome/siteChromeType';
import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import type { DocsAdjacentLink } from '@/lib/mukhda/components/bespoke/site/docs/docsAdjacentLinks';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

type DocsPagerProps = {
  prev?: DocsAdjacentLink | null;
  next?: DocsAdjacentLink | null;
};

/**
 * Previous / next chapter controls under a docs reading column.
 * Presentational only — pair with `docsAdjacentLinks` for catalogue order.
 * Next-leaning layout (two columns, eyebrow + title + chevron);
 * not shadcn Pagination (that model is numbered pages, not docs chapters).
 * Type matches site footer chrome (`siteChromeLabelType` / `siteChromeLinkType`).
 * Hover: destination title and chevron brighten together (footer chrome),
 * not `TextLink` (that recipe is single-line icon + label).
 */
export function DocsPager({ prev = null, next = null }: DocsPagerProps) {
  if (prev == null && next == null) {
    return null;
  }

  return (
    <nav
      aria-label="Previous and next pages"
      className="mt-(--muk-size-space-xl) grid grid-cols-2 gap-(--muk-size-space-md) pt-(--muk-size-space-lg)"
    >
      {prev != null ? (
        <PagerLink href={prev.href} direction="previous" label={prev.label} />
      ) : (
        <div aria-hidden />
      )}
      {next != null ? (
        <PagerLink
          href={next.href}
          direction="next"
          label={next.label}
          className="justify-self-end text-end"
        />
      ) : (
        <div aria-hidden />
      )}
    </nav>
  );
}

function PagerLink({
  href,
  direction,
  label,
  className,
}: {
  href: string;
  direction: 'previous' | 'next';
  label: string;
  className?: string;
}) {
  const previous = direction === 'previous';
  const chevronClassName =
    'row-start-2 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground';

  return (
    <Link
      href={href}
      className={cn(
        'group grid max-w-full gap-y-1',
        siteFocusRingClassName,
        previous
          ? 'grid-cols-[auto_1fr] items-center gap-x-(--muk-size-space-xs)'
          : 'grid-cols-[1fr_auto] items-center gap-x-(--muk-size-space-xs)',
        className,
      )}
    >
      {previous ? <ChevronLeft className={chevronClassName} aria-hidden /> : null}
      <span
        className={cn(typeClassName(siteChromeLabelType), previous ? 'col-start-2' : 'col-start-1')}
      >
        {previous ? 'Previous' : 'Next'}
      </span>
      <span
        className={cn(
          typeClassName(siteChromeLinkType),
          'row-start-2 min-w-0 truncate transition-colors group-hover:text-foreground',
          previous ? 'col-start-2' : 'col-start-1',
        )}
        title={label}
      >
        {label}
      </span>
      {!previous ? <ChevronRight className={chevronClassName} aria-hidden /> : null}
    </Link>
  );
}
