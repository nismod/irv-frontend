import { useLoaderData } from 'react-router-dom';

import { docsAdjacentLinks } from '@/lib/mukhda/components/bespoke/site/docs/docsAdjacentLinks';
import { DocsPageList } from '@/lib/mukhda/components/bespoke/site/docs/DocsPageList';
import { DocsPager } from '@/lib/mukhda/components/bespoke/site/docs/DocsPager';
import { DocsProse } from '@/lib/mukhda/components/bespoke/site/docs/DocsProse';
import { DocsTrail } from '@/lib/mukhda/components/bespoke/site/docs/DocsTrail';
import { siteProseBodyType } from '@/lib/mukhda/components/bespoke/site/siteReadingType';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { docsKit } from '@/pages/docs/docsKit';
import type { docsScopeHubLoader } from '@/pages/docs/docsScopeHubLoader';

/** Scope hub (`/docs/guide`, `/docs/national`). */
export function DocsScopeHubPage() {
  const { scope } = useLoaderData() as Awaited<ReturnType<typeof docsScopeHubLoader>>;
  const tree = docsKit.getDocsNavTree();
  const adjacent = docsAdjacentLinks(tree, scope.href);
  const trail = docsKit.docsTrail(scope.href, {
    currentLabel: scope.label,
  });

  return (
    <DocsProse>
      <div className="flex flex-col gap-(--muk-size-space-md)">
        <DocsTrail items={trail} />
        <SurfaceTitle level="display">{scope.label}</SurfaceTitle>
        {scope.description != null && scope.description.length > 0 ? (
          <TypeText as="p" {...siteProseBodyType}>
            {scope.description}
          </TypeText>
        ) : null}
        <DocsPageList
          pages={scope.sections.map((section) => ({
            href: section.href,
            title: section.title,
          }))}
        />
      </div>
      <DocsPager prev={adjacent.prev} next={adjacent.next} />
    </DocsProse>
  );
}
