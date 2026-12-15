import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

import { TextLink } from '@/lib/mukhda/components/bespoke/link/TextLink';
import { siteProseBodyType } from '@/lib/mukhda/components/bespoke/site/siteReadingType';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { IslandReadingPage } from '@/pages/site/IslandReadingPage';

import { NationalProviders } from './NationalProviders';

/** National-branch error UI (site chrome — not the legacy root error route). */
export function NationalRouteError() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const title = notFound ? 'Page not found' : 'Something went wrong';
  const detail = notFound ? 'That address is not available.' : 'This page could not be shown.';

  return (
    <NationalProviders>
      <IslandReadingPage title={title}>
        <TypeText as="p" {...siteProseBodyType}>
          {detail} Try again from{' '}
          <TextLink href="/" flow="inline" presentation="reading" underline>
            Home
          </TextLink>{' '}
          or{' '}
          <TextLink href="/view/hazard" flow="inline" presentation="reading" underline>
            Map
          </TextLink>
          .
        </TypeText>
      </IslandReadingPage>
    </NationalProviders>
  );
}
