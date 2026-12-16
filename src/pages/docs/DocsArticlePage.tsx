import { useLoaderData } from 'react-router-dom';

import type { docsArticleLoader } from '@/pages/docs/docsArticleLoader';
import { DocsArticleView } from '@/pages/docs/DocsArticleView';

/** Nested methodology article (`/docs/national/{section}/{page}`). */
export function DocsArticlePage() {
  const article = useLoaderData() as Awaited<ReturnType<typeof docsArticleLoader>>;
  return <DocsArticleView {...article} />;
}
