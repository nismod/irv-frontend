import { Outlet } from 'react-router-dom';

import { NationalProviders } from './NationalProviders';

/** National route shell: Pawehe session around the page outlet (chrome from AppChromeLayout). */
export function NationalLayout() {
  return (
    <NationalProviders>
      <Outlet />
    </NationalProviders>
  );
}
