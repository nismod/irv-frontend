import { Outlet } from 'react-router-dom';

import { IslandSiteProviders } from '@/pages/site/IslandSiteProviders';

/**
 * Pathless parent: one mukhda site shell for Root, National, and Docs routes.
 * Must sit under the router so nav links can read location.
 */
export function AppChromeLayout() {
  return (
    <IslandSiteProviders>
      <Outlet />
    </IslandSiteProviders>
  );
}
