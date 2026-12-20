import type { LoadedDocScope } from '@/lib/mukhda/components/bespoke/site/docs/content/docsContentTypes';

import { docsKit } from '@/pages/docs/docsKit';

/** Request path with trailing slashes stripped. */
export function docsPathnameFromRequest(request: Request): string {
  return new URL(request.url).pathname.replace(/\/+$/, '') || '/';
}

/** Scope whose hub href is this path or a prefix of it. */
export function docsScopeForPathname(pathname: string): LoadedDocScope | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return (
    docsKit
      .getScopes()
      .find((scope) => normalized === scope.href || normalized.startsWith(`${scope.href}/`)) ?? null
  );
}

export function docsNotFound(): never {
  throw new Response(null, { status: 404, statusText: 'Not Found' });
}
