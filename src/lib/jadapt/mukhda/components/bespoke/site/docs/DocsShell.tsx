import { Menu } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

import { siteChromeMutedLabelType } from '@/lib/mukhda/components/bespoke/site/chrome/siteChromeType';
import { docsMobileCatalogueSheetClassName } from '@/lib/mukhda/components/bespoke/site/docs/docsChrome';
import { DocsNav } from '@/lib/mukhda/components/bespoke/site/docs/DocsNav';
import {
  docsNavActiveLabel,
  type DocsNavNode,
} from '@/lib/mukhda/components/bespoke/site/docs/docsNavNode';
import { docsReadingRowClassName } from '@/lib/mukhda/components/bespoke/site/docs/docsReadingPad';
import { Button } from '@/lib/mukhda/components/shadcn/button';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/lib/mukhda/components/shadcn/sheet';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

type DocsShellProps = {
  /** Catalogue tree for the rail and mobile Sheet. */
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
 * docs page; outline optional). Mobile: chrome strip + Sheet. Optional `footer`
 * is a full-width sibling after the nav|content row when the product does not
 * mount footer outside the shell.
 */
export function DocsShell({ tree, footer, children }: DocsShellProps) {
  const pathname = useLocation().pathname;
  const [catalogueOpen, setCatalogueOpen] = useState(false);
  const stripLabel = docsNavActiveLabel(tree, pathname, 'Documentation');

  return (
    <div className="flex w-full flex-col">
      <div className="sticky top-(--muk-header-height) z-40 flex items-center gap-(--muk-size-space-sm) border-b border-border bg-background px-(--muk-padding-comfortable) py-(--muk-size-space-xs) md:hidden">
        <Sheet open={catalogueOpen} onOpenChange={setCatalogueOpen}>
          <SheetTrigger
            render={
              <Button
                type="button"
                variant="plain"
                size="icon-lg"
                className="rounded-none text-muted-foreground"
              />
            }
          >
            <Menu className="size-5" aria-hidden />
            <span className="sr-only">Open documentation menu</span>
          </SheetTrigger>
          <SheetContent side="left" className={docsMobileCatalogueSheetClassName}>
            <SheetTitle className="sr-only">Documentation</SheetTitle>
            <DocsNav tree={tree} variant="panel" onNavigate={() => setCatalogueOpen(false)} />
          </SheetContent>
        </Sheet>
        <p className={typeClassName(siteChromeMutedLabelType)}>{stripLabel}</p>
      </div>

      <div className="flex min-h-[calc(100svh-var(--muk-header-height))] w-full flex-col md:flex-row">
        <DocsNav tree={tree} variant="rail" />
        <div className={docsReadingRowClassName}>{children}</div>
      </div>

      {footer}
    </div>
  );
}
