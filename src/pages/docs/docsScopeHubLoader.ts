import type { LoaderFunctionArgs } from 'react-router';

import {
  docsNotFound,
  docsPathnameFromRequest,
  docsScopeForPathname,
} from '@/pages/docs/docsScopeFromPath';

/** Resolves a docs scope hub from the request path or 404. */
export async function docsScopeHubLoader({ request }: LoaderFunctionArgs) {
  const pathname = docsPathnameFromRequest(request);
  const scope = docsScopeForPathname(pathname);
  if (scope == null || scope.href !== pathname) {
    docsNotFound();
  }
  return { scope };
}
