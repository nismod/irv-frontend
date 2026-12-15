import type { RouteObject } from 'react-router';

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
    {
      path: 'national',
      children: [
        {
          index: true,
          lazy: async () => {
            const { DocsNationalHubPage } = await import('./DocsNationalHubPage');
            return { Component: DocsNationalHubPage };
          },
        },
        {
          path: ':section/:page',
          lazy: async () => {
            const { DocsNationalArticlePage } = await import('./DocsNationalArticlePage');
            const { docsNationalArticleLoader } = await import('./docsNationalArticleLoader');
            return {
              Component: DocsNationalArticlePage,
              loader: docsNationalArticleLoader,
            };
          },
        },
        {
          path: ':section',
          lazy: async () => {
            const { DocsNationalSectionPage } = await import('./DocsNationalSectionPage');
            const { docsNationalSectionLoader } = await import('./docsNationalSectionLoader');
            return {
              Component: DocsNationalSectionPage,
              loader: docsNationalSectionLoader,
            };
          },
        },
      ],
    },
  ],
};
