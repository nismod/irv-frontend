import Error from '@mui/icons-material/Error';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { Outlet, useLocation, useRouteError } from 'react-router-dom';

import { CustomScrollRestoration } from '@/lib/nav';

import { Nav } from '@/Nav';
import { globalStyleVariables } from '@/theme';

import { PageFooter } from './PageFooter';
import { DocumentSiteFooter } from './site/DocumentSiteFooter';
import { SHOW_LEGACY_MUI_CHROME } from './site/showLegacyMuiChrome';

/** Map stage under Root — omit document footer (National is a sibling branch). */
function isRootStagePath(pathname: string): boolean {
  return pathname === '/view' || pathname.startsWith('/view/');
}

function RootLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const showDocumentFooter = !SHOW_LEGACY_MUI_CHROME && !isRootStagePath(pathname);

  if (SHOW_LEGACY_MUI_CHROME) {
    return (
      <>
        <Nav height={globalStyleVariables.navbarHeight} />
        <Box
          sx={{
            position: 'absolute',
            top: globalStyleVariables.navbarHeight,
            bottom: 0,
            left: 0,
            right: 0,
          }}
        >
          {children}
          <PageFooter />
        </Box>
      </>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        minHeight: 0,
        position: 'relative',
      }}
    >
      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          position: 'relative',
        }}
      >
        {children}
      </Box>
      {showDocumentFooter ? <DocumentSiteFooter /> : null}
    </Box>
  );
}

export const RootRoute = () => (
  <RootLayout>
    <CustomScrollRestoration />
    <Outlet />
  </RootLayout>
);

export const RootErrorRoute = () => {
  const error: any = useRouteError();

  return (
    <RootLayout>
      <Container>
        <Box
          sx={{
            p: 2,
          }}
        >
          <Typography>
            <Error />{' '}
            {error.status === 404 ? 'Page not found (404)' : 'There was an unexpected error'}
          </Typography>
        </Box>
      </Container>
    </RootLayout>
  );
};
