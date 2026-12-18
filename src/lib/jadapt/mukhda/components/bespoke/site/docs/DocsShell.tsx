import { type ReactNode } from 'react';

import { DocsNav } from '@/lib/mukhda/components/bespoke/site/docs/DocsNav';
import { type DocsNavNode } from '@/lib/mukhda/components/bespoke/site/docs/docsNavNode';
import { docsReadingRowClassName } from '@/lib/mukhda/components/bespoke/site/docs/docsReadingPad';

type DocsShellProps = {
  /** Catalogue tree for the md+ rail. */
  tree: readonly DocsNavNode[];
  /**
   * Optional full-width footer after the catalogue + reading row (under the
   * whole docs chrome, not only the article column). Storybook and apps that
   * compose footer inside the shell pass it here. Products that mount
   * `SiteFooter` as a sibling after this shell omit this prop.
   */
  footer?: ReactNode;
  children: ReactNode;
};

/**
 * Documentation page recipe under the site header.
 * Article + page use native document scroll. Sticky catalogue and on-this-page
 * outline use `ScrollArea` (bounded side chrome). At xl the reading row always
 * reserves main + OTP slot via `docsReadingRowClassName` (same measure on every
 * docs page; outline optional). Below md there is no catalogue here: the site
 * nav sheet lists the docs pages. Optional `footer`
 * is a full-width sibling after the nav|content row when the product does not
 * mount footer outside the shell.
 */
export function DocsShell({ tree, footer, children }: DocsShellProps) {
  return (
    <div className="flex w-full flex-col">
      <div className="flex min-h-[calc(100svh-var(--muk-header-height))] w-full flex-col md:flex-row">
        <DocsNav tree={tree} />
        <div className={docsReadingRowClassName}>{children}</div>
      </div>

      {footer}
    </div>
  );
}
