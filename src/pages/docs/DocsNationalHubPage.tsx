import { docsAdjacentLinks } from '@/lib/mukhda/components/bespoke/site/docs/docsAdjacentLinks';
import { DocsPageList } from '@/lib/mukhda/components/bespoke/site/docs/DocsPageList';
import { DocsPager } from '@/lib/mukhda/components/bespoke/site/docs/DocsPager';
import { DocsProse } from '@/lib/mukhda/components/bespoke/site/docs/DocsProse';
import { DocsTrail } from '@/lib/mukhda/components/bespoke/site/docs/DocsTrail';
import { siteProseBodyType } from '@/lib/mukhda/components/bespoke/site/siteReadingType';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { DOC_NATIONAL_SCOPE_DESCRIPTION, DOC_NATIONAL_SCOPE_HREF } from '@/pages/docs/docCatalogue';
import { docsKit } from '@/pages/docs/docsKit';
import { PRODUCT_SURFACE_NAME } from '@/pages/site/productCopy';

/** Methodology scope hub (`/docs/national`; UI title from product copy). */
export function DocsNationalHubPage() {
  const sections = docsKit.getSections('national');
  const tree = docsKit.getDocsNavTree();
  const adjacent = docsAdjacentLinks(tree, DOC_NATIONAL_SCOPE_HREF);
  const trail = docsKit.docsTrail(DOC_NATIONAL_SCOPE_HREF, {
    currentLabel: PRODUCT_SURFACE_NAME,
  });

  return (
    <DocsProse>
      <div className="flex flex-col gap-(--muk-size-space-md)">
        <DocsTrail items={trail} />
        <SurfaceTitle level="display">{PRODUCT_SURFACE_NAME}</SurfaceTitle>
        <TypeText as="p" {...siteProseBodyType}>
          {DOC_NATIONAL_SCOPE_DESCRIPTION}
        </TypeText>
        <DocsPageList
          pages={sections.map((section) => ({
            href: section.href,
            title: section.title,
          }))}
        />
      </div>
      <DocsPager prev={adjacent.prev} next={adjacent.next} />
    </DocsProse>
  );
}
