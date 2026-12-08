import type { RouteObject } from 'react-router';

export const nationalRoute: RouteObject = {
  path: '/national',
  lazy: async () => {
    const { NationalLayout } = await import('./NationalLayout');
    const { NationalRouteError } = await import('./NationalRouteError');
    return {
      Component: NationalLayout,
      errorElement: <NationalRouteError />,
    };
  },
  children: [
    {
      index: true,
      lazy: async () => {
        const { NationalEntryRedirect } = await import('./NationalEntryRedirect');
        return { Component: NationalEntryRedirect };
      },
    },
    {
      path: ':iso3',
      lazy: async () => {
        const { NationalIso3Page } = await import('./NationalIso3Page');
        return { Component: NationalIso3Page };
      },
    },
  ],
};
