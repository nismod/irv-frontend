import type { ReactNode } from 'react';

import { PaweheProvider } from '@/lib/pawehe/session/PaweheProvider';

type NationalProvidersProps = {
  children: ReactNode;
};

/**
 * National stage session only. Site chrome comes from {@link AppChromeLayout}.
 */
export function NationalProviders({ children }: NationalProvidersProps) {
  return <PaweheProvider>{children}</PaweheProvider>;
}
