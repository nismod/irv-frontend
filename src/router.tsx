import type { RouteObject } from 'react-router';
import { redirect } from 'react-router';
import { createBrowserRouter } from 'react-router-dom';

import { downloadsRoute } from './modules/downloads/downloads-routes';
import { metricsRoute } from './modules/metrics/metrics-routes';
import { AboutPage } from './pages/AboutPage';
import { ArticlesIndexPage } from './pages/articles/ArticlesIndexPage';
import { loader as articleSlugLoader, ArticleSlugPage } from './pages/articles/ArticleSlugPage';
import { DataSourcesPage } from './pages/DataSourcesPage';
import { docsRoute } from './pages/docs/docs-routes';
import { GuidePage } from './pages/GuidePage';
import { IntroPage } from './pages/IntroPage';
import { nationalRoute } from './pages/national/national-routes';
import { RootErrorRoute, RootRoute } from './pages/root';
import { AppChromeLayout } from './pages/site/AppChromeLayout';
import { SHOW_LEGACY_MUI_CHROME } from './pages/site/showLegacyMuiChrome';
import { TermsPage } from './pages/TermsPage';

const rootChildren: RouteObject[] = [
  {
    path: '/',
    element: <IntroPage />,
  },
  {
    path: '/view',
    children: [
      { index: true, loader: () => redirect('/view/hazard') },
      {
        path: ':view',
        lazy: async () => {
          const { MapPage } = await import('./pages/map/MapPage');
          return { Component: MapPage };
        },
      },
    ],
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/guide',
    element: <GuidePage />,
  },
  {
    path: '/data',
    element: <DataSourcesPage />,
  },
  {
    path: '/terms-of-use',
    element: <TermsPage />,
  },
  {
    path: '/articles',
    children: [
      { index: true, element: <ArticlesIndexPage /> },
      { path: ':slug', element: <ArticleSlugPage />, loader: articleSlugLoader },
    ],
  },
  downloadsRoute,
  metricsRoute,
];

const rootRoute: RouteObject = {
  element: <RootRoute />,
  errorElement: <RootErrorRoute />,
  children: rootChildren,
};

/**
 * Island chrome wraps the whole app by default.
 * Legacy MUI chrome on Root only: Root sits outside AppChrome so bars do not stack;
 * National/Docs keep AppChrome.
 */
const routes: RouteObject[] = SHOW_LEGACY_MUI_CHROME
  ? [rootRoute, { element: <AppChromeLayout />, children: [nationalRoute, docsRoute] }]
  : [{ element: <AppChromeLayout />, children: [rootRoute, nationalRoute, docsRoute] }];

export const router = createBrowserRouter(routes, {
  // see https://reactrouter.com/6.30.0/upgrading/future
  future: {
    v7_relativeSplatPath: true,
    v7_fetcherPersist: true,
    v7_normalizeFormMethod: true,
    v7_partialHydration: true,
    v7_skipActionErrorRevalidation: true,
  },
});
