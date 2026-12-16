import type { LoaderFunctionArgs } from 'react-router';

import { collectDocHeadings } from '@/lib/mukhda/components/bespoke/site/docs/content/parseDocMarkdown';

import { docsKit } from '@/pages/docs/docsKit';
import {
  docsNotFound,
  docsPathnameFromRequest,
  docsScopeForPathname,
} from '@/pages/docs/docsScopeFromPath';

/** Loads a nested docs markdown article or 404. */
export async function docsArticleLoader({ params, request }: LoaderFunctionArgs) {
  const scope = docsScopeForPathname(docsPathnameFromRequest(request));
  if (scope == null) {
    docsNotFound();
  }

  const section = docsKit.parseSectionId(params.section ?? '', scope.id);
  if (section == null) {
    docsNotFound();
  }
  const page = docsKit.parsePageId(section, params.page ?? '', scope.id);
  if (page == null) {
    docsNotFound();
  }

  const doc = await docsKit.loadDoc({
    scopeId: scope.id,
    section,
    page,
  });
  const headings = collectDocHeadings(doc.body);
  const href = docsKit.pageHref({ scopeId: scope.id, section, page });
  const navTitle = docsKit.pageNavTitle({ scopeId: scope.id, section, page });

  return { doc, href, navTitle, headings };
}
