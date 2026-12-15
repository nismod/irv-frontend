import { Outlet } from 'react-router-dom';

import { DocsShell } from '@/lib/mukhda/components/bespoke/site/docs/DocsShell';

import { docsKit } from '@/pages/docs/docsKit';
import { DocsProviders } from '@/pages/docs/DocsProviders';

/** Docs route shell: site chrome, footer, and DocsShell around the page outlet. */
export function DocsLayout() {
  const tree = docsKit.getDocsNavTree();

  return (
    <DocsProviders>
      <DocsShell tree={tree}>
        <Outlet />
      </DocsShell>
    </DocsProviders>
  );
}
