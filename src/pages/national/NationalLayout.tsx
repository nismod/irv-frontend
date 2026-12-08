import { Outlet } from 'react-router-dom';

import { NationalProviders } from './NationalProviders';

/** National route shell: theme, session, and site chrome around the page outlet. */
export function NationalLayout() {
  return (
    <NationalProviders>
      <Outlet />
    </NationalProviders>
  );
}
