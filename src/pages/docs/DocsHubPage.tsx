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

import { DOC_HUB_DESCRIPTION } from '@/pages/docs/docCatalogue';
import { docsKit } from '@/pages/docs/docsKit';

/** Documentation hub — Guide and Metrics scopes. */
export function DocsHubPage() {
  const scopes = docsKit.getScopes();
  const tree = docsKit.getDocsNavTree();
  const adjacent = docsAdjacentLinks(tree, docsKit.hubHref);

  return (
    <DocsProse>
      <div className="flex flex-col gap-(--muk-size-space-md)">
        <SurfaceTitle level="display">Documentation</SurfaceTitle>
        <TypeText as="p" {...siteProseBodyType}>
          {DOC_HUB_DESCRIPTION}
        </TypeText>
        {scopes.map((scope) => (
          <section key={scope.id} className="flex flex-col items-start gap-(--muk-size-space-xs)">
            <SurfaceTitle level="primary" as="h2">
              <Link
                href={scope.href}
                className={cn(siteFocusRingClassName, 'hover:text-(--muk-text-link-hover-fg)')}
              >
                {scope.label}
              </Link>
            </SurfaceTitle>
            <DocsPageList
              pages={scope.sections.map((section) => ({
                href: section.href,
                title: section.title,
              }))}
            />
          </section>
        ))}
      </div>
      <DocsPager prev={adjacent.prev} next={adjacent.next} />
    </DocsProse>
  );
}
