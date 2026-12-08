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
        const { NationalShellPage } = await import('./NationalShellPage');
        return { Component: NationalShellPage };
      },
    },
  ],
};
