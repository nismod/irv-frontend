import type { LoaderFunctionArgs } from 'react-router';

import { collectDocHeadings } from '@/lib/mukhda/components/bespoke/site/docs/content/parseDocMarkdown';

import {
  docPageHref,
  docPageNavTitle,
  parseDocPageId,
  parseDocSectionId,
} from '@/pages/docs/docCatalogue';
import { docsKit } from '@/pages/docs/docsKit';

/** Loads a National methodology markdown article or 404. */
export async function docsNationalArticleLoader({ params }: LoaderFunctionArgs) {
  const section = parseDocSectionId(params.section ?? '');
  if (section == null) {
    throw new Response(null, { status: 404, statusText: 'Not Found' });
  }
  const page = parseDocPageId(section, params.page ?? '');
  if (page == null) {
    throw new Response(null, { status: 404, statusText: 'Not Found' });
  }

  const doc = await docsKit.loadDoc({
    scopeId: 'national',
    section,
    page,
  });
  const headings = collectDocHeadings(doc.body);
  const href = docPageHref(page);
  const navTitle = docPageNavTitle(page);

  return { doc, href, navTitle, headings };
}
