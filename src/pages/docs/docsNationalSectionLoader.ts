import type { LoaderFunctionArgs } from 'react-router';

import { parseDocSectionId } from '@/pages/docs/docCatalogue';
import { docsKit } from '@/pages/docs/docsKit';

/** Resolves a National docs section catalogue entry or 404. */
export async function docsNationalSectionLoader({ params }: LoaderFunctionArgs) {
  const sectionId = parseDocSectionId(params.section ?? '');
  if (sectionId == null) {
    throw new Response(null, { status: 404, statusText: 'Not Found' });
  }

  const section = docsKit.getSections('national').find((item) => item.id === sectionId);
  if (section == null) {
    throw new Response(null, { status: 404, statusText: 'Not Found' });
  }

  return { section };
}
