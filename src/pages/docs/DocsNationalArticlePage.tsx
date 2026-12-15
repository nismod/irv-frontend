import { useLoaderData } from 'react-router-dom';

import { docsAdjacentLinks } from '@/lib/mukhda/components/bespoke/site/docs/docsAdjacentLinks';
import { DocsArticle } from '@/lib/mukhda/components/bespoke/site/docs/DocsArticle';
import { DocsOutline } from '@/lib/mukhda/components/bespoke/site/docs/DocsOutline';
import { DocsPager } from '@/lib/mukhda/components/bespoke/site/docs/DocsPager';
import { DocsProse } from '@/lib/mukhda/components/bespoke/site/docs/DocsProse';
import { DocsTrail } from '@/lib/mukhda/components/bespoke/site/docs/DocsTrail';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';

import { docsKit } from '@/pages/docs/docsKit';
import type { docsNationalArticleLoader } from '@/pages/docs/docsNationalArticleLoader';

/** National methodology article page. */
export function DocsNationalArticlePage() {
  const { doc, href, navTitle, headings } = useLoaderData() as Awaited<
    ReturnType<typeof docsNationalArticleLoader>
  >;
  const tree = docsKit.getDocsNavTree();
  const adjacent = docsAdjacentLinks(tree, href);
  const trail = docsKit.docsTrail(href, { currentLabel: navTitle });

  return (
    <>
      <DocsProse>
        <article className="flex flex-col gap-(--muk-size-space-md)">
          <DocsTrail items={trail} />
          <SurfaceTitle level="display">{doc.title}</SurfaceTitle>
          <DocsArticle markdown={doc.body} />
        </article>
        <DocsPager prev={adjacent.prev} next={adjacent.next} />
      </DocsProse>
      {headings.length > 0 ? <DocsOutline items={headings} /> : null}
    </>
  );
}
