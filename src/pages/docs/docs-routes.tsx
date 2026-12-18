import type { RouteObject } from 'react-router';

function docsScopeRoute(path: string): RouteObject {
  return {
    path,
    children: [
      {
        index: true,
        lazy: async () => {
          const { DocsScopeHubPage } = await import('./DocsScopeHubPage');
          const { docsScopeHubLoader } = await import('./docsScopeHubLoader');
          return {
            Component: DocsScopeHubPage,
            loader: docsScopeHubLoader,
          };
        },
      },
      {
        path: ':section/:page',
        lazy: async () => {
          const { DocsArticlePage } = await import('./DocsArticlePage');
          const { docsArticleLoader } = await import('./docsArticleLoader');
          return {
            Component: DocsArticlePage,
            loader: docsArticleLoader,
          };
        },
      },
      {
        path: ':section',
        lazy: async () => {
          const { DocsSectionPage } = await import('./DocsSectionPage');
          const { docsSectionLoader } = await import('./docsSectionLoader');
          return {
            Component: DocsSectionPage,
            loader: docsSectionLoader,
          };
        },
      },
    ],
  };
}

export const docsRoute: RouteObject = {
  path: '/docs',
  lazy: async () => {
    const { DocsLayout } = await import('./DocsLayout');
    const { DocsRouteError } = await import('./DocsRouteError');
    return {
      Component: DocsLayout,
      errorElement: <DocsRouteError />,
    };
  },
  children: [
    {
      index: true,
      lazy: async () => {
        const { DocsHubPage } = await import('./DocsHubPage');
        return { Component: DocsHubPage };
      },
    },
    docsScopeRoute('guide'),
    docsScopeRoute('national'),
  ],
};
