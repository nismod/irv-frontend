import { useLoaderData } from 'react-router-dom';

import { docsAdjacentLinks } from '@/lib/mukhda/components/bespoke/site/docs/docsAdjacentLinks';
import { DocsPageList } from '@/lib/mukhda/components/bespoke/site/docs/DocsPageList';
import { DocsPager } from '@/lib/mukhda/components/bespoke/site/docs/DocsPager';
import { DocsProse } from '@/lib/mukhda/components/bespoke/site/docs/DocsProse';
import { DocsTrail } from '@/lib/mukhda/components/bespoke/site/docs/DocsTrail';
import { siteProseBodyType } from '@/lib/mukhda/components/bespoke/site/siteReadingType';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { DocsArticleView } from '@/pages/docs/DocsArticleView';
import { docsKit } from '@/pages/docs/docsKit';
import type { docsSectionLoader } from '@/pages/docs/docsSectionLoader';

/**
 * Section route. Child pages make this a hub. No child pages make this the
 * article.
 */
export function DocsSectionPage() {
  const loaded = useLoaderData() as Awaited<ReturnType<typeof docsSectionLoader>>;

  if (loaded.kind === 'article') {
    return (
      <DocsArticleView
        doc={loaded.doc}
        href={loaded.href}
        navTitle={loaded.navTitle}
        headings={loaded.headings}
      />
    );
  }

  const { section } = loaded;
  const tree = docsKit.getDocsNavTree();
  const adjacent = docsAdjacentLinks(tree, section.href);
  const trail = docsKit.docsTrail(section.href, {
    currentLabel: section.title,
  });

  return (
    <DocsProse>
      <div className="flex flex-col gap-(--muk-size-space-md)">
        <DocsTrail items={trail} />
        <SurfaceTitle level="display">{section.title}</SurfaceTitle>
        <div className="flex flex-col gap-(--muk-size-space-xs)">
          {section.description.map((paragraph) => (
            <TypeText key={paragraph} as="p" {...siteProseBodyType}>
              {paragraph}
            </TypeText>
          ))}
        </div>
        <DocsPageList pages={section.pages} />
      </div>
      <DocsPager prev={adjacent.prev} next={adjacent.next} />
    </DocsProse>
  );
}
