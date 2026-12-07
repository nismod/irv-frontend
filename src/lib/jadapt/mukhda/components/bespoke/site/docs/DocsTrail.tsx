import { Fragment } from 'react';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import { siteChromeMutedLabelType } from '@/lib/mukhda/components/bespoke/site/chrome/siteChromeType';
import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/lib/mukhda/components/shadcn/breadcrumb';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

/**
 * One crumb in a documentation trail.
 * Linked ancestors set `href`; the current page omits it (`BreadcrumbPage`).
 */
export type DocsTrailItem = {
  label: string;
  href?: string;
};

/**
 * Place line above a section or page (current page is the last crumb, not a
 * link). Product routes pass `docsTrail(pathname, { currentLabel })` — trails
 * follow the URL, not the nav tree.
 * Separators are sibling `li`s under the list — not nested inside items.
 */
export function DocsTrail({ items }: { items: readonly DocsTrailItem[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <Breadcrumb>
      <BreadcrumbList className={typeClassName(siteChromeMutedLabelType)}>
        {items.map((item, index) => (
          <Fragment key={`${item.href ?? 'current'}-${item.label}`}>
            {index > 0 ? <BreadcrumbSeparator>/</BreadcrumbSeparator> : null}
            <BreadcrumbItem>
              {item.href != null ? (
                <BreadcrumbLink
                  className={siteFocusRingClassName}
                  render={<Link href={item.href} />}
                >
                  {item.label}
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
