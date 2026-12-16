import type { ReactNode } from 'react';

import { DocumentSiteFooter } from '@/pages/site/DocumentSiteFooter';

type DocsProvidersProps = {
  children: ReactNode;
};

/**
 * Docs document column + footer. Site chrome comes from {@link AppChromeLayout}.
 * Omits Pawehe — docs is not a stage surface.
 */
export function DocsProviders({ children }: DocsProvidersProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      <DocumentSiteFooter />
    </div>
  );
}
