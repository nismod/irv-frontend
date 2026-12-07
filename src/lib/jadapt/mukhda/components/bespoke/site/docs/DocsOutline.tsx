import { useMemo } from 'react';

import { siteChromeLabelType } from '@/lib/mukhda/components/bespoke/site/chrome/siteChromeType';
import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import type { DocsHeadingDepth } from '@/lib/mukhda/components/bespoke/site/docs/content/parseDocMarkdown';
import {
  docsOutlineWidthClassName,
  docsReadingTopPadClassName,
} from '@/lib/mukhda/components/bespoke/site/docs/docsReadingPad';
import { useActiveDocsHeading } from '@/lib/mukhda/components/bespoke/site/docs/useActiveDocsHeading';
import { ScrollArea } from '@/lib/mukhda/components/shadcn/scroll-area';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

/** One heading link in a documentation outline. */
export type DocsOutlineItem = {
  id: string;
  label: string;
  /** `2` is a section. `3` is nested under the section above it. */
  depth: DocsHeadingDepth;
};

/**
 * In-page heading links for a documentation article.
 * Hidden below the xl breakpoint so a small screen keeps the catalogue only.
 * Sticky bounded side chrome (same height contract as `DocsNav` rail) uses
 * `ScrollArea`. At xl fills the reading row’s always-reserved trailing track.
 * “On this page” is a title above an inset list with a left border rail;
 * `##` / `###` nest via depth indent — no chevrons. Label top pad shares
 * `docsReadingTopPadClassName` with `DocsProse`. Active heading still comes
 * from window scroll.
 */
export function DocsOutline({ items }: { items: readonly DocsOutlineItem[] }) {
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const activeId = useActiveDocsHeading(ids);

  return (
    <nav
      aria-label="On this page"
      className={cn(
        'sticky top-(--muk-header-height) hidden h-[calc(100svh-var(--muk-header-height))] shrink-0 self-start xl:flex xl:flex-col',
        docsOutlineWidthClassName,
      )}
    >
      <p
        className={cn(
          typeClassName(siteChromeLabelType),
          'shrink-0 px-(--muk-padding-comfortable)',
          docsReadingTopPadClassName,
        )}
      >
        On this page
      </p>
      <ScrollArea className="min-h-0 flex-1">
        <ul className="flex flex-col px-(--muk-padding-comfortable) pt-(--muk-size-space-sm) pb-(--muk-padding-comfortable)">
          {items.map((item) => {
            const current = item.id === activeId;
            return (
              <li key={item.id} className="min-w-0">
                <a
                  href={`#${item.id}`}
                  title={item.label}
                  aria-current={current ? 'true' : undefined}
                  className={cn(
                    typeClassName({
                      step: 'label',
                      emphasis: current ? 'default' : 'muted',
                    }),
                    siteFocusRingClassName,
                    'block min-w-0 truncate border-s border-border py-(--muk-size-space-xs) ps-(--muk-size-space-sm)',
                    item.depth === 3 && 'ps-(--muk-size-space-md)',
                    current ? 'border-primary text-primary' : 'hover:text-foreground',
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </ScrollArea>
    </nav>
  );
}
