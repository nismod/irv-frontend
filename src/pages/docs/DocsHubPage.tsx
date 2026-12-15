import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import { docsAdjacentLinks } from '@/lib/mukhda/components/bespoke/site/docs/docsAdjacentLinks';
import { DocsPageList } from '@/lib/mukhda/components/bespoke/site/docs/DocsPageList';
import { DocsPager } from '@/lib/mukhda/components/bespoke/site/docs/DocsPager';
import { DocsProse } from '@/lib/mukhda/components/bespoke/site/docs/DocsProse';
import { siteProseBodyType } from '@/lib/mukhda/components/bespoke/site/siteReadingType';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { DOC_HUB_DESCRIPTION, DOC_NATIONAL_SCOPE_HREF } from '@/pages/docs/docCatalogue';
import { docsKit } from '@/pages/docs/docsKit';
import { PRODUCT_SURFACE_NAME } from '@/pages/site/productCopy';

/** Documentation hub — methodology sections for the island product surface. */
export function DocsHubPage() {
  const national = docsKit.getSections('national');
  const tree = docsKit.getDocsNavTree();
  const adjacent = docsAdjacentLinks(tree, '/docs');

  return (
    <DocsProse>
      <div className="flex flex-col gap-(--muk-size-space-md)">
        <SurfaceTitle level="display">Documentation</SurfaceTitle>
        <TypeText as="p" {...siteProseBodyType}>
          {DOC_HUB_DESCRIPTION}
        </TypeText>
        <section className="flex flex-col items-start gap-(--muk-size-space-xs)">
          <SurfaceTitle level="primary" as="h2">
            <Link
              href={DOC_NATIONAL_SCOPE_HREF}
              className={cn(siteFocusRingClassName, 'hover:text-(--muk-text-link-hover-fg)')}
            >
              {PRODUCT_SURFACE_NAME}
            </Link>
          </SurfaceTitle>
          <DocsPageList
            pages={national.map((section) => ({
              href: section.href,
              title: section.title,
            }))}
          />
        </section>
      </div>
      <DocsPager prev={adjacent.prev} next={adjacent.next} />
    </DocsProse>
  );
}
