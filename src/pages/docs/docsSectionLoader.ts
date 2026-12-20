import type { LoaderFunctionArgs } from 'react-router';

import { collectDocHeadings } from '@/lib/mukhda/components/bespoke/site/docs/content/parseDocMarkdown';

import { docsKit } from '@/pages/docs/docsKit';
import {
  docsNotFound,
  docsPathnameFromRequest,
  docsScopeForPathname,
} from '@/pages/docs/docsScopeFromPath';

/**
 * Resolves a docs section. A section with child pages is a hub. A section with
 * none is a leaf article.
 */
export async function docsSectionLoader({ params, request }: LoaderFunctionArgs) {
  const scope = docsScopeForPathname(docsPathnameFromRequest(request));
  if (scope == null) {
    docsNotFound();
  }

  const sectionId = docsKit.parseSectionId(params.section ?? '', scope.id);
  if (sectionId == null) {
    docsNotFound();
  }

  const section = docsKit.getSections(scope.id).find((item) => item.id === sectionId);
  if (section == null) {
    docsNotFound();
  }

  if (section.pages.length > 0) {
    return { kind: 'hub' as const, section };
  }

  const doc = await docsKit.loadSectionDoc({
    scopeId: scope.id,
    section: sectionId,
  });
  const headings = collectDocHeadings(doc.body);

  return {
    kind: 'article' as const,
    doc,
    href: section.href,
    navTitle: section.title,
    headings,
  };
}
